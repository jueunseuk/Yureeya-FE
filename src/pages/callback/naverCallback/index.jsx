import { useSignIn } from "@/hooks/localStorage";
import { ContentState } from "@/common/basic/contentStyles";
import * as A from "@/apis/authentication";
import { useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const NaverCallback = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const signIn = useSignIn();
    const started = useRef(false);

    useEffect(() => {
        const code = searchParams.get("code");
        const state = searchParams.get("state");

        if (code && !started.current) {
            started.current = true;
            handleNaverLogin(code, state);
        }
    }, []);

    const handleNaverLogin = async (code, state) => {
        try {
            await signIn(() => A.requestNaverUserInformation(code, state));

            navigate('/');
        } catch (err) {
            navigate('/');
        }
    };
    
    return <ContentState role="status">{searchParams.has("code") ? "로그인 정보를 확인하고 있어요." : "확인할 로그인 요청이 없어요."}</ContentState>;
};

export default NaverCallback;
