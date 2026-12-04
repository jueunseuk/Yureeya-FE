import axios from "axios";

export const authTimeout = 10000;

const authTransport = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_BASE_URL,
    withCredentials: true,
    timeout: authTimeout,
});

const accessErrors = new Set(["INVALID_ACCESS_TOKEN", "AUTH_002", "AUTH_013", "UNAUTHORIZED"]);
const refreshAccessCookie = () => authTransport.post("/auth/token/refresh", {});

export const isAccessRejected = (error) =>
    error.response?.status === 401 && accessErrors.has(error.response.data?.code);

const isRefreshRejected = (error) => {
    const { status, data } = error.response ?? {};
    return (status === 401 && data?.code === "AUTH_003")
        || (status === 404 && data?.code === "AUTH_004")
        || (status === 400 && data?.code === "USER_001");
};

let hasSession;
let sessionRevision = 0;
let refreshRevision = 0;
let refreshPromise = null;
let lastRefreshError = null;
let sessionChange = null;
let logoutPromise = null;
const sessionEndListeners = new Set();

const advanceSession = () => {
    sessionRevision += 1;
    refreshRevision = 0;
    lastRefreshError = null;
};

export const initializeSession = (hasCachedUser) => {
    hasSession ??= hasCachedUser;
    return hasSession;
};

export const getAuthVersion = () => ({ session: sessionRevision, refresh: refreshRevision });
export const isCurrentSession = (version) => version?.session === sessionRevision;
export const canRecoverSession = (version) => hasSession && !sessionChange && isCurrentSession(version);

export const onSessionEnd = (listener) => {
    sessionEndListeners.add(listener);
    return () => { sessionEndListeners.delete(listener); };
};

export const endSession = () => {
    advanceSession();
    hasSession = false;
    for (const listener of sessionEndListeners) listener();
};

export const recoverSession = (version) => {
    if (refreshPromise) return refreshPromise;

    // HttpOnly cookies are sent by the browser. The revision identifies requests sent before a refresh settled.
    if (version.refresh !== refreshRevision) {
        return lastRefreshError ? Promise.reject(lastRefreshError) : Promise.resolve();
    }

    refreshPromise = refreshAccessCookie()
        .then(() => {
            if (!isCurrentSession(version)) return;
            refreshRevision += 1;
            lastRefreshError = null;
        })
        .catch((error) => {
            if (isCurrentSession(version)) {
                refreshRevision += 1;
                lastRefreshError = error;
                if (isRefreshRejected(error)) endSession();
            }
            throw error;
        })
        .finally(() => { refreshPromise = null; });

    return refreshPromise;
};

const changeSession = (operation) => {
    if (sessionChange) return Promise.reject(new axios.CanceledError("Authentication change in progress"));

    // Let an outstanding Set-Cookie arrive before a login or logout writes the next cookies.
    const previousRefresh = refreshPromise?.then(() => ({}), (error) => ({ error }));
    advanceSession();
    sessionChange = Promise.resolve(previousRefresh).then(operation).finally(() => { sessionChange = null; });
    return sessionChange;
};

export const startSession = (request) => changeSession(async () => {
    const response = await request();
    if (!response?.data?.userId) throw new Error("Login response did not include a user");

    advanceSession();
    hasSession = true;
    return { user: response.data, version: getAuthVersion() };
});

const postLogout = () => authTransport.post("/auth/logout");

const logoutWithAccessCookie = async (previousRefresh) => {
    try {
        return await postLogout();
    } catch (error) {
        if (!isAccessRejected(error) || !hasSession) throw error;
        if (previousRefresh) throw previousRefresh.error ?? error;

        // The server protects logout with the Access Token. Recover here only when it rejects that cookie.
        await refreshAccessCookie();
        return postLogout();
    }
};

export const logoutSession = () => {
    if (logoutPromise) return logoutPromise;

    logoutPromise = changeSession(async (previousRefresh) => {
        let response;
        try {
            response = await logoutWithAccessCookie(previousRefresh);
        } catch (error) {
            if (!isRefreshRejected(error) && !isAccessRejected(error)) throw error;
        }
        endSession();
        return response;
    }).finally(() => { logoutPromise = null; });

    return logoutPromise;
};
