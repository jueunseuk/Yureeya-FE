import * as G from "@/apis/gallery";
import * as S from "./styles";
import * as BC from "@/common/basic/BasicComponent";
import information from "@/assets/icon/etc/information.svg";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import useUserInfo from "@/hooks/localStorage";
import { SkeletonItem } from "@/common/skeleton/Skeleton";

const GallerySummary = () => {
    const navigate = useNavigate();
    const [images, setImages] = useState([]);
    const [skeleton, setSkeleton] = useState(true);
    const user = useUserInfo();
    const [amount, setAmount] = useState(12);

    const handleNavigateGallery = () => {
        navigate("/gallery");
    }

    const handleNavigateGalleryPost = (galleryId) => {
        if (!user || !user.userId) {
            alert("로그인 후 이용가능합니다.");
            return;
        }
        navigate(`/gallery/${galleryId}`);
    }

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setSkeleton(true);
                const response = await G.getRandomImages(amount);
                setImages(response.data);
            } catch(error) {
                
            } finally {
                setSkeleton(false);
            }
        }
        fetchPosts();
    }, []);

    return (
        <>
            <S.Wrapper>
                <S.TitleArea>
                    <BC.HorizontalWrapper $gap={"5px"}>
                        <S.Text as="h2">유리 갤러리</S.Text>
                        <BC.Icon src={information} title="갤러리에 업로드 된 사진 중 12장을 랜덤으로 보여줍니다."/>
                    </BC.HorizontalWrapper>
                    <S.Action type="button" onClick={handleNavigateGallery}>더보기</S.Action>
                </S.TitleArea>
                <S.ContentArea>
                    {skeleton ? 
                        Array.from({ length: 12 }).map((_, index) => (
                            <SkeletonItem key={index} $width={"100%"} style={{aspectRatio: "1"}}/>
                        ))
                        : images?.map((image) => (
                            <S.GalleryItem
                                key={image.galleryImageId}
                                src={encodeURI(image.imageUrl)}
                                alt="갤러리 사진"
                                loading="lazy"
                                onClick={() => handleNavigateGalleryPost(image.galleryId)}
                            />
                    ))}
                </S.ContentArea>
            </S.Wrapper>
        </>
    )
}

export default GallerySummary;