import { useNavigate } from "react-router-dom";
import * as S from "./styles";

const GuestInfo = () => {
    const navigate = useNavigate();

    const handleNavigateLogin = () => {
        navigate('/auth/login');
    };

    return (
        <S.Wrapper aria-labelledby="guest-account-title">
            <div>
                <h2 id="guest-account-title" className="typo-title-2">내 계정</h2>
                <p>로그인 후 프로필과 활동을 확인할 수 있어요.</p>
            </div>
            <S.LoginButton onClick={handleNavigateLogin}>로그인 <span aria-hidden="true">↗</span></S.LoginButton>
        </S.Wrapper>
    );
};

export default GuestInfo;
