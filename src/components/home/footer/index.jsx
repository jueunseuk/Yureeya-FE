import * as S from "./styles";
import favicon from "@/assets/branding/favicon.svg";
import { useNavigate } from "react-router-dom";

const Footer = () => {
    const navigate = useNavigate();

    const handleNavigate = (url) => {
        navigate(`/${url}`);
    };

    return (
        <>
            <S.Wrapper>
                <S.Inner>
                    <S.Group>
                        <S.Title>서비스</S.Title>
                        <S.Text onClick={() => handleNavigate("new")}>게시판</S.Text>
                        <S.Text onClick={() => handleNavigate("user/craftshop")}>유리공방</S.Text>
                        <S.Text onClick={() => handleNavigate("user/shop")}>유리상점</S.Text>
                        <S.Text onClick={() => handleNavigate("event")}>이벤트</S.Text>
                        <S.Text onClick={() => handleNavigate("calendar")}>캘린더</S.Text>
                        <S.Text onClick={() => handleNavigate("poll")}>투표</S.Text>
                        <S.Text onClick={() => handleNavigate("ranking")}>랭킹</S.Text>
                    </S.Group>
                    <S.Group>
                        <S.Title>약관·정책</S.Title>
                        <S.Text onClick={() => handleNavigate("terms")}>서비스 이용약관</S.Text>
                        <S.Text onClick={() => handleNavigate("policy")}>개인정보 보호정책</S.Text>
                        <S.Text onClick={() => handleNavigate("disclaimer")}>책임의 한계 및 법적 고지</S.Text>
                    </S.Group>
                    <S.Group>
                        <S.Title>이용 안내</S.Title>
                        <S.Text onClick={() => handleNavigate("guide")}>커뮤니티 이용가이드</S.Text>
                        <S.Text onClick={() => handleNavigate("faq")}>FAQ</S.Text>
                        <S.Text onClick={() => handleNavigate("suggestion")}>건의하기</S.Text>
                        <S.Text onClick={() => handleNavigate("complaint")}>신고하기</S.Text>
                    </S.Group>
                    <S.Group>
                        <S.Title>운영 정보</S.Title>
                        <p>Name : 윤준수(Junsu Yun)</p>
                        <p>Email : junsu120202@gmail.com</p>
                        <p>Tel : 010-6558-4431</p>
                        <S.Text onClick={() => handleNavigate("about")}>About</S.Text>
                        <S.LinkText href="https://jundyu.tistory.com/" target="_blank" rel="noopener noreferrer">Blog</S.LinkText>
                        <S.LinkText href="https://github.com/jueunseuk" target="_blank" rel="noopener noreferrer">Github</S.LinkText>
                    </S.Group>
                    <S.Brand><img src={favicon} alt="" width="32" height="32" />유리야</S.Brand>
                </S.Inner>
            </S.Wrapper>
        </>
    );
}

export default Footer;