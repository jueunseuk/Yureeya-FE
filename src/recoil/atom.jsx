import { atom } from "recoil";
import { initializeSession, onSessionEnd } from "@/apis/authSession";

export const signupState = atom ({
    key : 'signupState',
    default: {
        method: '',
        email: ''
    },
});


const signedOut = { status: "UNAUTHENTICATED", user: null };

export const toUserInfo = ({ userId, nickname, role, name, createdAt, profileUrl, color }) =>
    ({ userId, nickname, role, name, createdAt, profileUrl, color });

const readUserInfo = () => {
    try {
        const user = JSON.parse(localStorage.getItem("userInfo"));
        return user?.userId ? toUserInfo(user) : null;
    } catch {
        return null;
    }
};

const cacheUserInfo = (user) => {
    try {
        if (user) localStorage.setItem("userInfo", JSON.stringify(user));
        else localStorage.removeItem("userInfo");
    } catch {
        // Authentication continues through cookies when storage is unavailable.
    }
};

export const authState = atom({
    key: "authState",
    default: signedOut,
    effects: [({ setSelf, onSet, trigger }) => {
        if (trigger === "get") {
            const user = readUserInfo();
            if (initializeSession(Boolean(user)) && user) {
                setSelf({ status: "INITIALIZING", user });
            }
        }

        onSet(({ user }) => cacheUserInfo(user));
        return onSessionEnd(() => {
            cacheUserInfo(null);
            setSelf(signedOut);
        });
    }],
});

export const userSidebarState = atom({
    key: "userSidebarState",
    default: null,
    effects: [({ resetSelf }) => onSessionEnd(resetSelf)],
});
