import axios from "axios";
import { canRecoverSession, endSession, getAuthVersion, isAccessRejected, isCurrentSession, recoverSession } from "./authSession";

const instance = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_BASE_URL,
    withCredentials: true,
});

const backend = new URL(instance.defaults.baseURL || "/", globalThis.location?.origin ?? "http://localhost");
const authEndpoints = new Set([
    "/auth/login", "/auth/logout", "/auth/signup", "/auth/token/refresh", "/auth/password", "/auth/naver",
    "/auth/email/verification", "/auth/email/verification/validation",
    "/auth/naver/callback", "/auth/google/callback", "/auth/kakao/callback",
]);

instance.interceptors.request.use((config) => {
    const target = new URL(config.url, new URL(config.baseURL || backend, backend));
    const path = target.pathname.replace(/\/$/, "");
    if (config.withCredentials && target.origin === backend.origin && !authEndpoints.has(path)) {
        if (config._retry && !canRecoverSession(config._authVersion)) {
            throw new axios.CanceledError("Authentication session changed");
        }
        config._authVersion = getAuthVersion();
    }
    return config;
});

instance.interceptors.response.use(
    (response) => {
        const version = response.config._authVersion;
        if (version && !isCurrentSession(version)) throw new axios.CanceledError("Authentication session changed");
        return response;
    },
    async (error) => {
        const request = error.config;
        const version = request?._authVersion;
        if (!version || !isAccessRejected(error) || !canRecoverSession(version) || request.signal?.aborted) throw error;

        if (request._retry) {
            if (version.refresh === getAuthVersion().refresh) endSession();
            throw error;
        }

        request._retry = true;
        await recoverSession(version);
        return instance(request);
    }
);

export default instance;
