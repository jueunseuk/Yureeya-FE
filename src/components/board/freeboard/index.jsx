import * as P from "@/apis/post";
import * as S from "./styles";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { BOARD_BY_PATH } from "@/constants/boardGroup";
import { formatDate } from "@/util/dateFormatter";
import { getEmpathyColor } from "@/util/empathySelector";

const FreeBoard = () => {
    const {subPath} = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const [totalPage, setTotalPage] = useState(0);
    const [totalElements, setTotalElements] = useState(0);
    const [posts, setPosts] = useState([]);
    const [listStatus, setListStatus] = useState("loading");
    const navigate = useNavigate();
    
    const boardInfo = BOARD_BY_PATH[subPath];
    const boardId = boardInfo.id;
    const sort = "createdAt";

    const handleClickPage = (pageNum) => {
        setSearchParams({ page: pageNum });
    }

    const handleNavigatePost = (id) => {
        navigate(`/${subPath}/${id}`, {
            state: {
                page: page > 0 ? page - 1 : 0, sort, boardId, boardName: subPath
            }
        });
    };

    useEffect(() => {
        const fetchPosts = async () => {
            setListStatus("loading");
            try {
                const response = await P.getBoardPosts({page: page > 0 ? page - 1 : 0, sort, boardId});
                setPosts(response.data.content);
                setTotalElements(response.data.totalElements);
                setTotalPage(response.data.totalPages);
                setListStatus("ready");
            } catch {
                setListStatus("error");
            }
        }
        fetchPosts();
    }, [searchParams, subPath]);

    const getPageComponent = () => {
        const pages = Array.from({length: totalPage}, (_, i) => i+1);

        return (
            <>
                {pages.map((pageNum) => (
                        <S.PageButton aria-current={page === pageNum ? "page" : undefined} aria-label={pageNum + "페이지"} key={pageNum} onClick={() => handleClickPage(pageNum)}>
                            {pageNum}
                        </S.PageButton>
                ))}
            </>
        )
    };


    const statusMessage = { loading: "게시글을 불러오는 중입니다.", error: "게시글을 불러오지 못했습니다.", ready: "아직 표시할 게시글이 없습니다." }[listStatus];

    return (
        <S.Wrapper aria-labelledby="board-title">
            <S.Heading>
                <h1 id="board-title" className="typo-display">{boardInfo.label}</h1>
                <p className="typo-content-1">{boardInfo.description}</p>
                <p className="typo-label">전체 {totalElements}개</p>
            </S.Heading>
            <S.Table data-table-interactive="" role="table" aria-labelledby="board-title">
                <thead role="rowgroup">
                    <tr role="row">
                        <S.Field data-numeric="" scope="col">번호</S.Field>
                        <S.Field scope="col">제목</S.Field>
                        <S.Field scope="col">작성자</S.Field>
                        <S.Field scope="col">작성일</S.Field>
                        <S.Field data-numeric="" scope="col">조회</S.Field>
                        <S.Field data-numeric="" scope="col">추천</S.Field>
                    </tr>
                </thead>
                <tbody role="rowgroup">
                    {posts.map((post, idx) => (
                        <S.Row key={post.postId} role="row">
                            <S.Column data-numeric="" data-field="number" role="cell">{totalElements - ((page - 1) * 20 + idx)}</S.Column>
                            <S.Column data-field="title" role="cell">
                                <S.Action type="button" data-title onClick={() => handleNavigatePost(post.postId)}>
                                    {post.title}
                                    {post.commentCnt > 0 && <S.CommentCount aria-label={`댓글 ${post.commentCnt}개`}>{post.commentCnt}</S.CommentCount>}
                                </S.Action>
                            </S.Column>
                            <S.Column data-field="author" role="cell">
                                <S.Action type="button" onClick={() => navigate(`/users/${post.userId}`)}>{post.userNickname}</S.Action>
                            </S.Column>
                            <S.Column data-field="date" role="cell">{formatDate(post.createdAt, 3)}</S.Column>
                            <S.Column data-numeric="" data-field="views" role="cell">{post.viewCnt}</S.Column>
                            <S.Column data-numeric="" data-field="empathy" data-emphasis={getEmpathyColor(post.empathyCnt)} role="cell">{post.empathyCnt}</S.Column>
                        </S.Row>
                    ))}
                </tbody>
            </S.Table>
            {posts.length === 0 && <S.Empty className="typo-content-2" role="status">{statusMessage}</S.Empty>}
            {totalPage > 0 && <S.Pagination aria-label="게시판 페이지">{getPageComponent()}</S.Pagination>}
        </S.Wrapper>
    );
};

export default FreeBoard;
