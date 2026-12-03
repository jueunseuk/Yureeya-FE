import * as P from "@/apis/post";
import * as S from "./styles";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { formatDate } from "@/util/dateFormatter";
import { SkeletonItem } from "@/common/skeleton/Skeleton";

const LatestPost = () => {
    const page = 0;
    const sort = "createdAt";
    const [posts, setPosts] = useState([]);
    const [skeleton, setSkeleton] = useState(true);
    const navigate = useNavigate();

    const handleNavigatePost = (boardName, id, boardId) => {
        navigate(`/${boardName}/${id}`, {
            state: {
                page, sort, boardId, boardName
            }
        });
    };

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setSkeleton(true);
                const response = await P.getAllPosts({page, sort});
                setPosts(response.data.content);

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
                    <S.Text as="h2">최신글</S.Text>
                    <S.Action type="button" onClick={() => navigate("/new")}>더보기</S.Action>
                </S.TitleArea>
                    <S.Table role="table">
                        <colgroup>
                            <col style={{width: "15%"}}/>
                            <col style={{width: "41%"}}/>
                            <col style={{width: "12%"}}/>
                            <col style={{width: "12%"}}/>
                            <col style={{width: "15%"}}/>
                        </colgroup>
                        <tbody role="rowgroup">
                            {skeleton ?
                                Array.from({ length: 15 }).map((_, index) => (
                                    <S.Row role="row" key={index}>
                                        <S.FirstColumn role="cell"><SkeletonItem $width="100%" $height="15px" $radius={"5px"} /></S.FirstColumn>
                                        <S.Column role="cell"><SkeletonItem $width="100%" $height="15px" $radius={"5px"} /></S.Column>
                                        <S.Column role="cell"><SkeletonItem $width="100%" $height="15px" $radius={"5px"} /></S.Column>
                                        <S.Column role="cell"><SkeletonItem $width="100%" $height="15px" $radius={"5px"} /></S.Column>
                                        <S.Column role="cell"><SkeletonItem $width="100%" $height="15px" $radius={"5px"} /></S.Column>
                                    </S.Row>
                                ))
                                : posts.slice(0, 15).map((post) => (
                                <S.Row role="row" key={post.postId}>
                                    <S.FirstColumn role="cell"><S.RowAction type="button" onClick={() => navigate(`/${post.boardName}`)}>[{post.boardKorean}]</S.RowAction></S.FirstColumn>
                                    <S.Column role="cell" $align={"left"}><S.RowAction type="button" onClick={() => handleNavigatePost(post.boardName, post.postId, post.boardId)}>{post.title}{post.commentCnt > 0 ? (<S.Comment>{post.commentCnt}</S.Comment>) : ""}</S.RowAction></S.Column>
                                    <S.Column role="cell" $align={"left"}><S.RowAction type="button" onClick={() => navigate(`/users/${post.userId}`)}>{post.userNickname}</S.RowAction></S.Column>
                                    <S.Column role="cell"><S.Text $color={"var(--color-text-secondary)"}>{formatDate(post.createdAt, 3)}</S.Text></S.Column>
                                    <S.Column role="cell"><S.Text $color={"var(--color-text-secondary)"}>{post.viewCnt}</S.Text></S.Column>
                                </S.Row>
                            ))}
                        </tbody>
                    </S.Table>
            </S.Wrapper>
        </>
    )
}

export default LatestPost;