import { useSignIn } from "@/hooks/localStorage";
import { ContentState } from "@/common/basic/contentStyles";
import * as A from "@/apis/authentication";
import { useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const KakaoCallback = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const signIn = useSignIn();
    const started = useRef(false);

    useEffect(() => {
        const code = searchParams.get("code");

        if (code && !started.current) {
            started.current = true;
            handleKakaoLogin(code);
        }
    }, []);

    const handleKakaoLogin = async (code) => {
        try {
            await signIn(() => A.requestKakaoUserInformation(code));

            navigate('/');
        } catch (err) {
            if(err.response?.data?.code === "AUTH_014") {
                navigate('/auth/login');
            } else navigate('/');
        }
    };
    
    return <ContentState role="status">{searchParams.has("code") ? "로그인 정보를 확인하고 있어요." : "확인할 로그인 요청이 없어요."}</ContentState>;
}

export default KakaoCallback;