import { useCallback } from "react";
import { useRecoilValue, useResetRecoilState, useSetRecoilState } from "recoil";
import { authState, toUserInfo, userSidebarState } from "@/recoil/atom";
import { canRecoverSession, getAuthVersion, startSession } from "@/apis/authSession";
import { getLocalInfo, getUserSidebar } from "@/apis/user";

const createUserQuery = (request) => {
    let pending;

    return async (apply, { version = getAuthVersion(), afterChange = false } = {}) => {
        if (!canRecoverSession(version)) return;
        const previous = pending?.session === version.session ? pending : null;

        // A mutation can require a response newer than the one already in flight.
        if (!previous || (afterChange && previous.started)) {
            const next = { session: version.session, started: false };
            next.promise = Promise.resolve(previous?.promise).catch(() => {}).then(() => {
                if (!canRecoverSession(version)) return;
                next.started = true;
                return request();
            });
            pending = next;
        }

        const query = pending;
        try {
            const response = await query.promise;
            if (query === pending && canRecoverSession(version) && response?.data) apply(response.data);
        } finally {
            if (query === pending) pending = null;
        }
    };
};

const queryProfile = createUserQuery(getLocalInfo);
const querySidebar = createUserQuery(getUserSidebar);

const useUserInfo = () => useRecoilValue(authState).user;

export const useRefreshUserInfo = () => {
    const setAuth = useSetRecoilState(authState);

    return useCallback(async ({ version = getAuthVersion(), afterChange = false } = {}) => {
        try {
            await queryProfile((data) => {
                if (!data.userId) return;
                const user = toUserInfo(data);
                setAuth((previous) => {
                    if (!canRecoverSession(version)) return previous;
                    if (previous.status === "AUTHENTICATED"
                        && Object.keys(user).every((key) => user[key] === previous.user[key])) return previous;
                    return { status: "AUTHENTICATED", user };
                });
            }, { version, afterChange });
        } finally {
            // A temporary transport failure leaves the last known profile available.
            setAuth((previous) => previous.status === "INITIALIZING" && canRecoverSession(version)
                ? { ...previous, status: "AUTHENTICATED" }
                : previous);
        }
    }, [setAuth]);
};

export const useSignIn = () => {
    const setAuth = useSetRecoilState(authState);
    const resetSidebar = useResetRecoilState(userSidebarState);
    const refreshUserInfo = useRefreshUserInfo();

    return async (request) => {
        const { user, version } = await startSession(request);
        if (!canRecoverSession(version)) return;
        resetSidebar();
        setAuth({ status: "AUTHENTICATED", user: toUserInfo(user) });
        try {
            await refreshUserInfo({ version });
        } catch {
            // The login response already supplies the profile when revalidation is temporarily unavailable.
        }
    };
};

export const useRefreshUserSidebar = () => {
    const setSidebar = useSetRecoilState(userSidebarState);

    return useCallback(async ({ afterChange = false } = {}) => {
        const version = getAuthVersion();
        try {
            await querySidebar((data) => {
                setSidebar((previous) => canRecoverSession(version) ? data : previous);
            }, { version, afterChange });
        } catch {
            // Keep the previously displayed balances if the sidebar request fails.
        }
    }, [setSidebar]);
};

export default useUserInfo;
