import * as EP from "@/apis/exposurePost";
import * as S from "./styles";
import * as BC from "@/common/basic/BasicComponent";
import loudspeaker from "@/assets/icon/post/loudspeaker.svg";
import information from "@/assets/icon/etc/information.svg";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { formatDate } from "@/util/dateFormatter";
import { SkeletonItem } from "@/common/skeleton/Skeleton";
import useUserInfo from "@/hooks/localStorage";

const LoudSpeakerPost = () => {
    const user = useUserInfo();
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
        if(!user) return;
        const fetchPosts = async () => {
            try {
                setSkeleton(true);
                const response = await EP.getExposedPosts();
                setPosts(response.data);

            } catch(error) {
                
            } finally {
                setSkeleton(false);
            }
        }
        fetchPosts();
    }, []);

    return (
        <>
            {posts?.length > 0 && <S.Wrapper>
                <S.TitleArea>
                    <BC.Icon src={loudspeaker} $w={"15px"} />
                    <S.Text as="h2">스포트라이트</S.Text>
                    <S.TooltipWrapper>
                        <S.TooltipButton aria-label="스포트라이트 안내" aria-describedby="home-spotlight-info"><BC.Icon src={information} alt="" /></S.TooltipButton>
                        <S.TooltipText id="home-spotlight-info" role="tooltip">
                            <strong>스포트라이트란?</strong>
                            <p>확성기 아이템으로 메인 페이지에 노출한 게시글입니다. 노출은 사용 시점부터 24시간 유지됩니다.</p>
                        </S.TooltipText>
                    </S.TooltipWrapper>
                </S.TitleArea>
                    <S.Table data-table-density="compact" data-table-interactive="" aria-label="스포트라이트" aria-busy={skeleton} role="table">
                        <colgroup>
                            <col style={{ width: "15%" }} />
                            <col style={{ width: "51%" }} />
                            <col style={{ width: "12%" }} />
                            <col style={{ width: "12%" }} />
                            <col style={{ width: "10%" }} />
                        </colgroup>
                        <tbody role="rowgroup">
                            {skeleton ?
                                Array.from({ length: 5 }).map((_, index) => (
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
                                    <S.Column data-numeric="" role="cell"><S.Text $color={"var(--color-text-secondary)"}>{post.viewCnt}</S.Text></S.Column>
                                </S.Row>
                            ))}
                        </tbody>
                    </S.Table>
            </S.Wrapper>}
        </>
    )
}

export default LoudSpeakerPost;
