import { ContentState } from "@/common/basic/contentStyles";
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
    const [failed, setFailed] = useState(false);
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
                setFailed(true);
            } finally {
                setSkeleton(false);
            }
        }
        fetchPosts();
    }, []);

    return (
        <S.Wrapper aria-labelledby="home-latest" data-feed-compact={!skeleton && posts.length < 3 ? "" : undefined}>
            <S.TitleArea>
                <h2 id="home-latest">최신글</h2>
                <S.Action type="button" onClick={() => navigate("/new")}>전체 게시글 <span aria-hidden="true">↗</span></S.Action>
            </S.TitleArea>
            {skeleton ? (
                <S.Loading role="status" aria-label="최신글 불러오는 중">
                    {Array.from({ length: 3 }).map((_, index) => (
                        <SkeletonItem key={index} $width={index === 0 ? "90%" : "70%"} $height="20px" />
                    ))}
                </S.Loading>
            ) : posts.length === 0 ? (
                <ContentState>{failed ? "최신글을 불러올 수 없어요." : "아직 올라온 글이 없어요."}</ContentState>
            ) : (
                <S.Items>
                    {posts.slice(0, 15).map((post) => (
                        <S.Item key={post.postId}>
                            <S.PostTitle type="button" onClick={() => handleNavigatePost(post.boardName, post.postId, post.boardId)}>
                                {post.title}
                                {post.commentCnt > 0 && <S.Comment aria-label={`댓글 ${post.commentCnt}개`}>{post.commentCnt}</S.Comment>}
                            </S.PostTitle>
                            <S.Metadata>
                                <button type="button" onClick={() => navigate(`/${post.boardName}`)}>{post.boardKorean}</button>
                                <button type="button" onClick={() => navigate(`/users/${post.userId}`)}>{post.userNickname}</button>
                                <span>{formatDate(post.createdAt, 3)}</span>
                                <span>조회 {post.viewCnt}</span>
                            </S.Metadata>
                        </S.Item>
                    ))}
                </S.Items>
            )}
        </S.Wrapper>
    );
};

export default LatestPost;
