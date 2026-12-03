import * as S from "./styles";
import notFound from "@/assets/image/404.png";

const WrongPage = ({type}) => {

    const getSystemMessage = () => {
        switch(type) {
            case "post" : return "존재하지 않거나 삭제된 게시글입니다.";
            default : return "존재하지 않는 페이지입니다.";
        }
    };

    return (
        <S.Wrapper>
            <img src={notFound} alt="" />
            <h1 className="typo-heading-2">{getSystemMessage()}</h1>
        </S.Wrapper>
    );
}

export default WrongPage;
