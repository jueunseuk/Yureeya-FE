import * as P from "@/apis/post";
import * as S from "./styles";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { BOARD_BY_PATH } from "@/constants/boardGroup";
import { formatDate, toJavaLocalDateTime } from "@/util/dateFormatter";
import { getEmpathyColor } from "@/util/empathySelector";

const PopularBoard = () => {
    const {subPath} = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const [period, setPeriod] = useState("1440");
    const [totalPage, setTotalPage] = useState(0);
    const [totalElements, setTotalElements] = useState(0);
    const [posts, setPosts] = useState([]);
    const navigate = useNavigate();
    const sort = "empathyCnt";

    const boardInfo = BOARD_BY_PATH[subPath];
    const boardId = boardInfo.id;

    const handleClickPeriod = (value) => {
        setPeriod(value);
    }

    const handleClickPage = (pageNum) => {
        setSearchParams({ page: pageNum });
    }

    const handleNavigatePost = (boardName, id, boardId) => {
        navigate(`/${boardName}/${id}`, {
            state: {
                page: page > 0 ? page - 1 : 0, sort, boardId, boardName
            }
        });
    };

    useEffect(() => {
        const fetchPosts = async () => {
            const now = new Date();
            const newStart = new Date(now.getTime() - parseInt(period) * 60 * 1000);
        
            const start = toJavaLocalDateTime(newStart);
            const end = toJavaLocalDateTime(now);

            try {
                const response = await P.getPopularPosts({page: page > 0 ? page - 1 : 0, sort, start, end});
                setPosts(response.data.content);
                setTotalElements(response.data.totalElements);
                setTotalPage(response.data.totalPages);
            } catch(error) {
                
            }
        }
        fetchPosts();
    }, [searchParams, period, subPath]);

    const getPageComponent = () => {
        const pages = Array.from({length: Math.min(totalPage, 5)}, (_, i) => i+1);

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
                        <S.Text $size={"11px"} $weight={"700"}>{Math.min(totalElements, 100)}</S.Text>
                        <S.Text $size={"11px"}>개의 글</S.Text>
                    </S.TextArea>
                    <S.SortArea>
                        <S.Sort onClick={() => handleClickPeriod("1440")} $weight={period === "1440" ? 700 : ""}>24시간 이내</S.Sort>
                        <S.Text $size={"11px"}>|</S.Text>
                        <S.Sort onClick={() => handleClickPeriod("10080")} $weight={period === "10080" ? 700 : ""}>일주일 이내</S.Sort>
                        <S.Text $size={"11px"}>|</S.Text>
                        <S.Sort onClick={() => handleClickPeriod("40320")} $weight={period === "40320" ? 700 : ""}>한 달 이내</S.Sort>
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

export default PopularBoard;
