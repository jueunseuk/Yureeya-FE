import * as P from "@/apis/post";
import * as S from "./styles";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { BOARD_BY_PATH } from "@/constants/boardGroup";
import { useEffect, useState } from "react";
import { formatDate } from "@/util/dateFormatter";
import { getEmpathyColor } from "@/util/empathySelector";

const NewBoard = () => {
    const {subPath} = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const [sort, setSort] = useState("createdAt");
    const [totalPage, setTotalPage] = useState(0);
    const [totalElements, setTotalElements] = useState(0);
    const [posts, setPosts] = useState([]);
    const navigate = useNavigate();

    const boardInfo = BOARD_BY_PATH[subPath];
    const boardId = boardInfo.id;

    const handleClickSort = (value) => {
        setSort(value);
    }

    const handleClickPage = (pageNum) => {
        setSearchParams({ page: pageNum });
    };

    const handleNavigatePost = (boardName, id, boardId) => {
        navigate(`/${boardName}/${id}`, {
            state: {
                page: page > 0 ? page - 1 : 0, sort, boardId, boardName
            }
        });
    };

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await P.getAllPosts({page: page > 0 ? page - 1 : 0, sort});
                setPosts(response.data.content);
                setTotalElements(response.data.totalElements);
                setTotalPage(response.data.totalPages);
            } catch(error) {
                
            }
        }
        fetchPosts();
    }, [searchParams, sort, subPath]);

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
                <S.Title>{boardInfo.label}</S.Title>
                <S.Description>{boardInfo.description}</S.Description>
                <S.TableHeader>
                    <S.TextArea>
                        <S.Text $size={"11px"} $weight={"700"}>{totalElements}</S.Text>
                        <S.Text $size={"11px"}>개의 글</S.Text>
                    </S.TextArea>
                    <S.SortArea>
                        <S.Sort onClick={() => handleClickSort("createdAt")} $weight={sort === "createdAt" ? 700 : ""}>최신순</S.Sort>
                        <S.Text $size={"11px"}>|</S.Text>
                        <S.Sort onClick={() => handleClickSort("empathyCnt")} $weight={sort === "empathyCnt" ? 700 : ""}>추천순</S.Sort>
                        <S.Text $size={"11px"}>|</S.Text>
                        <S.Sort onClick={() => handleClickSort("viewCnt")} $weight={sort === "viewCnt" ? 700 : ""}>조회순</S.Sort>
                    </S.SortArea>
                </S.TableHeader>
                <S.Table data-table-interactive="" role="table">
                    <thead role="rowgroup">
                        <S.FirstRow role="row">
                            <S.Field scope="col">게시판</S.Field>
                            <S.Field scope="col">제목</S.Field>
                            <S.Field scope="col" $align={"left"}>작성자</S.Field>
                            <S.Field scope="col">작성일</S.Field>
                            <S.Field data-numeric="" scope="col">조회</S.Field>
                            <S.Field data-numeric="" scope="col">추천</S.Field>
                        </S.FirstRow>
                    </thead>
                    <tbody role="rowgroup">
                        {posts.map((post) => (
                            <S.Row role="row" key={post.postId}>
                                <S.Column role="cell" data-field="board"><S.Action type="button" onClick={() => navigate(`/${post.boardName}`)}>{post.boardKorean}</S.Action></S.Column>
                                <S.Column role="cell" data-field="title"><S.Action type="button" data-title onClick={() => handleNavigatePost(post.boardName, post.postId, post.boardId)}>{post.title}{post.commentCnt > 0 ? (<S.Comment>{post.commentCnt}</S.Comment>) : ""}</S.Action></S.Column>
                                <S.Column role="cell" data-field="author"><S.Action type="button" onClick={() => navigate(`/users/${post.userId}`)}>{post.userNickname}</S.Action></S.Column>
                                <S.Column role="cell" data-field="date">{formatDate(post.createdAt, 3)}</S.Column>
                                <S.Column data-numeric="" role="cell" data-field="views">{post.viewCnt}</S.Column>
                                <S.Column data-numeric="" role="cell" data-field="empathy" data-emphasis={getEmpathyColor(post.empathyCnt)}>{post.empathyCnt}</S.Column>
                            </S.Row>
                        ))}
                    </tbody>
                </S.Table>
                <S.PaginationArea aria-label="게시판 페이지">
                    {getPageComponent()}
                </S.PaginationArea>
            </S.Wrapper>
        </>
    )
}

export default NewBoard;
