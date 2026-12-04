import { MediaPreview } from "@/common/basic/MediaGrid";
import { ContentState } from "@/common/basic/contentStyles";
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
        <S.Wrapper aria-labelledby="home-gallery">
            <S.TitleArea>
                <BC.HorizontalWrapper $gap="5px">
                    <h2 id="home-gallery">유리 갤러리</h2>
                    <BC.Icon src={information} alt="" title="갤러리에 업로드 된 사진 중 12장을 랜덤으로 보여줍니다." />
                </BC.HorizontalWrapper>
                <S.Action type="button" onClick={handleNavigateGallery}>갤러리 보기 <span aria-hidden="true">↗</span></S.Action>
            </S.TitleArea>
            <S.ContentArea data-mosaic={skeleton || images?.length >= 3} aria-busy={skeleton}>
                {skeleton ? Array.from({ length: 12 }).map((_, index) => (
                    <SkeletonItem key={index} $width="100%" $height="auto" style={{ aspectRatio: 1 }} />
                )) : images?.length ? images.map((image, index) => (
                    <S.GalleryItem key={image.galleryImageId} type="button" aria-label={`갤러리 사진 ${index + 1} 열기`} onClick={() => handleNavigateGalleryPost(image.galleryId)}>
                        <MediaPreview src={image.imageUrl && encodeURI(image.imageUrl)} />
                    </S.GalleryItem>
                )) : <ContentState>표시할 사진이 없어요.</ContentState>}
            </S.ContentArea>
        </S.Wrapper>
    );
};

export default GallerySummary;
