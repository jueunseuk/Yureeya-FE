import { ContentState } from "@/common/basic/contentStyles";
import { MediaPreview, PhotoTile } from "@/common/basic/MediaGrid";
import * as G from "@/apis/gallery";
import * as T from "@/apis/tag";
import * as S from "./styles";
import * as BC from "@/common/basic/BasicComponent";
import upload from "@/assets/icon/gallery/upload.svg";
import GalleryUpload from "@/components/modal/galleryUpload";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { BOARD_BY_PATH } from "@/constants/boardGroup";
import { useEffect, useState } from "react";
import { SkeletonItem } from "@/common/skeleton/Skeleton";
import { formatDate } from "@/util/dateFormatter";

const GalleryBoard = () => {
    const {subPath} = useParams();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const sort = searchParams.get("sort") || "picturedAt";
    const name = searchParams.get("name") || null;
    const [totalPage, setTotalPage] = useState(0);
    const [totalElements, setTotalElements] = useState(0);
    const [images, setImages] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [skeleton, setSkeleton] = useState(true);
    const [failed, setFailed] = useState(false);
    const [isToggleOpen, setIsToggleOpen] = useState(false);
    const [tagData, setTagData] = useState([]);

    const handleToggle = () => {
        setIsToggleOpen(prev => !prev);
    };

    const boardInfo = BOARD_BY_PATH[subPath];
    const boardId = boardInfo.id;

    const handleClickSort = (value) => {
        setSearchParams({ page: 1, sort : value });
    }

    const handleOpenModal = () => {
        setIsModalOpen(true);
    }

    const handleCloseModal = () => {
        setIsModalOpen(false);
    }

    const handleClickPage = (pageNum) => {
        setSearchParams({ page: pageNum, sort : sort });
    }

    const handleClickTag = (target) => {
        if(name === target) {
            setSearchParams({page: page, sort: sort});
        } else {
            setSearchParams({page: page, sort: sort, name: target});
        }
    };

    const handleNavigateGallery = (galleryId) => {
        navigate(`/gallery/${galleryId}`);
    }

    const fetchImages = async () => {
        try {
            setSkeleton(true);
            setFailed(false);
            if(name) {
                const response = await G.getAllGalleryImages({page: page > 0 ? page - 1 : 0, sort, "name": name});
                setImages(response.data.content);
                setTotalElements(response.data.totalElements);
                setTotalPage(response.data.totalPages);
            } else {
                const response = await G.getAllGalleryImages({page: page > 0 ? page - 1 : 0, sort});
                setImages(response.data.content);
                setTotalElements(response.data.totalElements);
                setTotalPage(response.data.totalPages);
            }
        } catch(error) {
            setFailed(true);
        } finally {
            setSkeleton(false);
        }
    };

    const fetchGalleryTags = async () => {
        if(!isToggleOpen) {
            return;
        }

        try {
            const response = await T.getTagList();
            setTagData(response.data);
        } catch(error) {

        }
    };

    useEffect(() => {
        fetchImages();
    }, [searchParams, sort, name]);

    useEffect(() => {
        fetchGalleryTags();
    }, [isToggleOpen])

    const getPageComponent = () => {
        const pages = Array.from({length: totalPage}, (_, i) => i+1);

        return (
            <>
                {pages.map((pageNum) => (
                        <S.PageButton aria-current={page === pageNum ? "page" : undefined} key={pageNum} onClick={() => handleClickPage(pageNum)}>
                            {pageNum}
                        </S.PageButton>
                ))}
            </>
        )
    };

    return (
        <>
            <S.Wrapper>
                {isModalOpen && <GalleryUpload onClose={handleCloseModal} />}
                <S.Title>{boardInfo.label}</S.Title>
                <S.Description>{boardInfo.description}</S.Description>
                <BC.VerticalWrapper $ai={"flex-start"} style={{padding: "8px 12px", backgroundColor: "var(--color-secondary-subtle)", marginTop: "10px", cursor: "pointer"}}>
                    <BC.HorizontalWrapper $jc={"flex-start"} onClick={handleToggle} style={{width: "100%"}}>
                        <BC.Text $size={"12px"} style={{width: "20px"}}>{!isToggleOpen ? "▶" : "▼"}</BC.Text>
                        <BC.Text $size={"14px"} $weight={"800"}>태그</BC.Text>
                    </BC.HorizontalWrapper>
                    {isToggleOpen && (
                        <BC.HorizontalWrapper $jc={"flex-start"} $gap={"7px"} style={{flexWrap: "wrap", padding: "7px 0"}}>
                            {tagData.map((tag) => (
                                <BC.Text key={tag.tagId} $color={name === null || tag.name === name ? "var(--color-on-primary)" : "var(--color-text-secondary)"} $size={"13px"} style={{backgroundColor: name === null || tag.name === name ? "var(--color-primary)" : "var(--color-surface)", borderRadius: "5px", padding: "2px 4px", transition: "all 0.2s ease"}}
                                    onClick={() => handleClickTag(tag.name)}
                                >#{tag.name}</BC.Text>
                            ))}
                        </BC.HorizontalWrapper>
                    )}
                </BC.VerticalWrapper>
                <S.Header>
                    <S.TextArea>
                        <S.Text $size={"11px"} $weight={"700"}>{totalElements}</S.Text>
                        <S.Text $size={"11px"}>개의 사진</S.Text>
                    </S.TextArea>
                    <S.GalleryUploadButton onClick={handleOpenModal}>
                        <S.Icon src={upload}></S.Icon>유리 사진 업로드
                    </S.GalleryUploadButton>
                    <S.SortArea>
                        <S.Sort title="최근에 찍은 사진 순으로 정렬" onClick={() => handleClickSort("picturedAt")} aria-pressed={sort === "picturedAt"}>New</S.Sort>
                        <S.Sort title="사용자의 최근 업로드 순으로 정렬" onClick={() => handleClickSort("createdAt")} aria-pressed={sort === "createdAt"}>History</S.Sort>
                    </S.SortArea>
                </S.Header>
                <S.GalleryArea aria-busy={skeleton}>
                    {skeleton ? Array.from({ length: 16 }, (_, idx) => (
                        <SkeletonItem key={idx} $width="100%" $height="auto" style={{ aspectRatio: 1 }} />
                    )) : failed ? <ContentState>사진을 불러올 수 없어요.</ContentState> : images?.length ? images.map((image) => (
                        <PhotoTile key={image.galleryImageId} onClick={() => handleNavigateGallery(image.galleryId)}>
                            <MediaPreview src={image.imageUrl && encodeURI(image.imageUrl)} />
                            <strong>{image.title}</strong>
                            <small>{formatDate(image.pictureAt, 2)} · @{image.nickname}</small>
                        </PhotoTile>
                    )) : <ContentState>표시할 사진이 없어요.</ContentState>}
                </S.GalleryArea>
                <S.PaginationArea aria-label="목록 페이지">
                    {getPageComponent()}
                </S.PaginationArea>
            </S.Wrapper>
        </>
    )
}

export default GalleryBoard;
