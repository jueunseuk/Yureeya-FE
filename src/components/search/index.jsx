import searchIcon from "@/assets/icon/etc/search.png";
import * as S from "./style";
import * as SE from "@/apis/search";
import * as BC from "@/common/basic/BasicComponent";
import check from "@/assets/icon/etc/check.svg";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import NicknameSearch from "./nicknameSearch";
import TitleSearch from "./titleSearch";
import ContentSearch from "./contentSearch";
import CommentSearch from "./commentSearch";
import GallerySearch from "./gallerySearch";

const SearchComponent = () => {
    const [loading, setLoading] = useState(true);
    const [searchParams, setSearchParams] = useSearchParams();
    const [searchText, setSearchText] = useState(searchParams.get("keyword") || "");
    const [type, setType] = useState(searchParams.get("type") || "nickname");
    const [sort, setSort] = useState(searchParams.get("sort") || "createdAt");
    const [page, setPage] = useState(Number(searchParams.get("page")) || 0);
    const [size, setSize] = useState(Number(searchParams.get("size")) || 10);
    const [direction, setDirection] = useState(searchParams.get("direction") || "DESC");
    const [data, setData] = useState([]);
    const [pagination, setPagination] = useState({});

    useEffect(() => {
        fetchSearchData();
    }, [searchParams.toString()]);

    const fetchSearchData = async () => {
        try {
            setLoading(true);
            const response = await SE.getSearchResult({
                keyword: searchText,
                type,
                sort,
                page,
                size,
                direction,
            });

            setData(response.data.content);
            setPagination(response.data);
        } catch(error) {

        } finally {
            setLoading(false);
        }
    };

    const handleSearch = () => {
        setSearchParams({
            keyword: searchText,
            type,
            sort,
            page,
            size,
            direction,
        });
    };

    const handleClickPage = (pageNum) => {
        setPage(pageNum - 1);
        setSearchParams({
            keyword: searchText,
            type,
            sort,
            page: pageNum - 1,
            size,
            direction,
        });
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSearch();
            fetchSearchData();
        }
    };

    const getTypeToKorean = (type) => {
        switch(type) {
            case "nickname": return "닉네임";
            case "title": return "제목";
            case "content": return "내용";
            case "comment": return "댓글";
            case "gallery": return "갤러리";
        }
    };

    const getSearchResultComponent = () => {
        switch(searchParams.get("type")) {
            case "nickname": return <NicknameSearch data={data} pagination={pagination} />;
            case "title": return <TitleSearch data={data} pagination={pagination} />;
            case "content": return <ContentSearch data={data} pagination={pagination} />;
            case "comment": return <CommentSearch data={data} pagination={pagination} />;
            case "gallery": return <GallerySearch data={data} pagination={pagination} />;
        }
    };

    const getPageComponent = () => {

        const pages = Array.from({ length: pagination.totalPages }, (_, i) => i + 1);

        return (
            <S.PaginationArea aria-label="목록 페이지">
                {pages.map((pageNum) => (
                    <S.PageButton
                        key={pageNum}
                        aria-current={page === pageNum - 1 ? "page" : undefined}
                        onClick={() => handleClickPage(pageNum)}
                    >
                        {pageNum}
                    </S.PageButton>
                ))}
            </S.PaginationArea>
        );
    };

    return (
        <>
            <S.Wrapper>
                <h1 className="typo-heading-1">검색</h1>
                <BC.VerticalWrapper $gap={"10px"}>
                    <BC.HorizontalWrapper $jc={"flex-start"} $ai={"center"} $gap={"10px"} style={{width: "100%", flexWrap: "wrap"}}>
                        <BC.Text $size={"15px"} $weight={"700"}>검색 대상</BC.Text>
                        <S.SelectItem $select={type === "nickname"} aria-pressed={type === "nickname"} type="button" onClick={() => setType("nickname")}>
                            닉네임
                            {type === "nickname" && <BC.Icon src={check} $w={"11px"} />}
                        </S.SelectItem>
                        <S.SelectItem $select={type === "title"} aria-pressed={type === "title"} type="button" onClick={() => setType("title")}>
                            제목
                            {type === "title" && <BC.Icon src={check} $w={"11px"} />}
                        </S.SelectItem>
                        <S.SelectItem $select={type === "content"} aria-pressed={type === "content"} type="button" onClick={() => setType("content")}>
                            내용
                            {type === "content" && <BC.Icon src={check} $w={"11px"} />}
                        </S.SelectItem>
                        <S.SelectItem $select={type === "comment"} aria-pressed={type === "comment"} type="button" onClick={() => setType("comment")}>
                            댓글
                            {type === "comment" && <BC.Icon src={check} $w={"11px"} />}
                        </S.SelectItem>
                        <S.SelectItem $select={type === "gallery"} aria-pressed={type === "gallery"} type="button" onClick={() => setType("gallery")}>
                            갤러리
                            {type === "gallery" && <BC.Icon src={check} $w={"11px"} />}
                        </S.SelectItem>
                    </BC.HorizontalWrapper>
                    <BC.HorizontalWrapper $jc={"flex-start"} $ai={"center"} $gap={"10px"} style={{width: "100%", flexWrap: "wrap"}}>
                        <BC.Text $size={"15px"} $weight={"700"}>정렬 기준</BC.Text>
                        <S.SelectItem $select={sort === "createdAt"} aria-pressed={sort === "createdAt"} type="button" onClick={() => setSort("createdAt")}>
                            최신순
                            {sort === "createdAt" && <BC.Icon src={check} $w={"11px"} />}
                        </S.SelectItem>
                    </BC.HorizontalWrapper>
                    <BC.HorizontalWrapper $jc={"flex-start"} $ai={"center"} $gap={"10px"} style={{width: "100%", flexWrap: "wrap"}}>
                        <BC.Text $size={"15px"} $weight={"700"}>정렬 방향</BC.Text>
                        <S.SelectItem $select={direction === "DESC"} aria-pressed={direction === "DESC"} type="button" onClick={() => setDirection("DESC")}>
                            내림차순
                            {direction === "DESC" && <BC.Icon src={check} $w={"11px"} />}
                        </S.SelectItem>
                        <S.SelectItem $select={direction === "ASC"} aria-pressed={direction === "ASC"} type="button" onClick={() => setDirection("ASC")}>
                            오름차순
                            {direction === "ASC" && <BC.Icon src={check} $w={"11px"} />}
                        </S.SelectItem>
                    </BC.HorizontalWrapper>
                </BC.VerticalWrapper>
                <BC.HorizontalWrapper $jc={"center"}>
                    <S.SearchInput type="search" aria-label="검색어" value={searchText} onKeyDown={handleKeyDown} onChange={(e) => setSearchText(e.target.value)} placeholder={`${getTypeToKorean(type)}(으)로 검색..`} />
                    <S.SearchButton onClick={handleSearch} aria-label="검색 실행"><img src={searchIcon} alt="" /></S.SearchButton>
                </BC.HorizontalWrapper>
            </S.Wrapper>
            <S.Wrapper>
                {loading ? <BC.EmptyBox $w={"100%"} $h={"300px"} $size={"15px"}>로딩 중..</BC.EmptyBox>
                    :
                    data.length === 0 ? 
                    <BC.EmptyBox $w={"100%"} $h={"100px"} $size={"15px"}>검색 결과가 존재하지 않습니다..</BC.EmptyBox>
                    :
                    <>
                        {getSearchResultComponent()}
                        {getPageComponent()}
                    </>
                }
            </S.Wrapper>
        </>
    );
};

export default SearchComponent;
