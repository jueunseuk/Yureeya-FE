import * as S from "./styles";

const ImageFullScreen = ({onClose, profile}) => {
    return (
        <S.Wrapper label="이미지 크게 보기" onDismiss={onClose} onClick={onClose} >
            <S.Content>
                <S.Image src={profile} />
            </S.Content>
        </S.Wrapper>
    );
};

export default ImageFullScreen;
