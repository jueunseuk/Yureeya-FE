import * as S from "./styles";
import * as BC from "@/common/basic/BasicComponent";
import * as U from "@/apis/user";
import * as UI from "@/apis/inventory";
import { useEffect, useState } from "react";
import { UserProfileImage } from "@/common/func/UserProfile";
import useUserInfo from "@/hooks/localStorage";

const InventoryUseModal = ({onClose, selectItem}) => {
    const user = useUserInfo();
    const [targetId, setTargetId] = useState();
    const [targetName, setTargetName] = useState("");
    const [data, setData] = useState([]);


    const handleClickInventoryItem = async (item) => {
        try {
            const otherId = targetId;
            const postId = targetId;
            const response = await UI.useInventoryItem(item.userInventoryId, {otherId, postId});
            switch(response.data.type) {
                case "ATTENDANCE_PLUS_TICKET" : {
                    alert(`아이템을 사용해서 연속 출석일 수가 ${response.data.data}로 증가하였습니다.`);
                    break;
                }
                case "RANDOM_SAND_BOX" : {
                    alert(`아이템을 사용해서 모래알을 ${response.data.data}만큼 획득했습니다.`);
                    break;
                }
                case "GLASS_GIFT_TICKET" : {
                    alert(`아이템을 사용해서 ${response.data.data}님에게 성공적으로 유리 조각을 선물했습니다.`);
                    break;
                }
                case "RANDOM_EMOTICON_BOX" : {
                    alert(`아이템을 사용해서 성공적으로 ${response.data.data} 이모티콘을 획득했습니다.`);
                    break;
                }
                case "LOUD_SPEAKER" : {
                    alert(`아이템을 사용해서 성공적으로 ${response.data.data} 게시글을 메인 페이지에 띄웠습니다.`);
                    break;
                }
                default : {
                    alert(`${item.name} 아이템을 성공적으로 사용했습니다.`);
                }
            }

            onClose();
        } catch(error) {

        }
    };

    const fetchPostList = async () => {
        try {
            const response = await U.getUserPosts(user.userId, {page:0, sort: "createdAt", size: 100, direction: "DESC"});
            setData(response.data.content);
        } catch(error) {

        }
    };

    const fetchUserList = async () => {
        try {
            const response = await U.getUserList();
            setData(response.data);
        } catch(error) {

        }
    };

    useEffect(() => {
        if(selectItem.shopItemId === 402) {
            fetchUserList();
        }
        if(selectItem.shopItemId === 405) {
            fetchPostList();
        }
    }, []);
    
    return (
        <>
            <S.Wrapper label="아이템 사용" onDismiss={onClose}>
                <S.Content>
                    <S.Text $size={"18px"}><S.Text $size={"18px"} $weight={"600"}>{selectItem.name}</S.Text> 아이템을 {targetName ? `"${targetName}"에게 `: ""}사용하시겠습니까?</S.Text>
                    {selectItem.description && <BC.Text $color={"var(--color-text-secondary)"}>{selectItem.description}</BC.Text>}
                    {selectItem.shopItemId === 402 &&
                        <BC.VerticalWrapper $gap={"3px"}
                            style={{backgroundColor: "var(--color-surface)", width: "100%", maxHeight: "16rem", padding: "var(--spacing-2)", border: "1px solid var(--color-divider)", borderRadius: "var(--radius-sm)", overflowY: "auto", cursor: "pointer"}}
                        >
                            <BC.Text $size={"15px"} $weight={"600"}>사용자 목록</BC.Text>
                            {data?.map((user) => (
                                <BC.HorizontalWrapper key={user.userId} $jc={"flex-start"} $gap={"10px"} style={{width: "100%", backgroundColor: targetId === user.userId ? "var(--color-primary-subtle)" : "", padding: "5px", borderRadius: "8px", transition: "all 0.2s ease"}}
                                    onClick={() => {setTargetId(user.userId); setTargetName(user.nickName);}}
                                >
                                    <UserProfileImage user={user} height={"30px"} width={"30px"} radius={"30px"} />
                                    <BC.Text $size={"11px"} $weight={"600"} style={{backgroundColor: "var(--color-surface-secondary)", borderRadius: "5px", padding: "1px 5px"}}>{user.role}</BC.Text>
                                    <BC.Text $size={"13px"}>{user.nickName}</BC.Text>
                                </BC.HorizontalWrapper>
                            ))}
                        </BC.VerticalWrapper>
                    }
                    {selectItem.shopItemId === 405 &&
                        <BC.VerticalWrapper $gap={"3px"}
                            style={{backgroundColor: "var(--color-surface)", width: "100%", maxHeight: "16rem", padding: "var(--spacing-2)", border: "1px solid var(--color-divider)", borderRadius: "var(--radius-sm)", overflowY: "auto", cursor: "pointer"}}
                        >
                            <BC.Text $size={"15px"} $weight={"600"}>작성 게시글 목록</BC.Text>
                            {data?.map((post) => (
                                <BC.HorizontalWrapper key={post.postId} $jc={"flex-start"} $gap={"10px"} style={{width: "100%", backgroundColor: targetId === post.postId ? "var(--color-primary-subtle)" : "", padding: "5px", borderRadius: "8px", transition: "all 0.2s ease"}}
                                    onClick={() => {setTargetId(post.postId); setTargetName(post.title);}}
                                >
                                    <BC.Text $size={"13px"} $weight={"600"}>[{post.boardKorean}]</BC.Text>
                                    <BC.Text $size={"13px"} style={{width: "50%", textOverflow: "ellipsis", overflowX: "hidden", whiteSpace: "nowrap"}}>{post.title}</BC.Text>
                                </BC.HorizontalWrapper>
                            ))}
                        </BC.VerticalWrapper>
                    }
                    <S.HorizontalWrapper>
                        <S.Button $variant="primary" onClick={() => handleClickInventoryItem(selectItem)}>사용</S.Button>
                        <S.Button onClick={onClose}>취소</S.Button>
                    </S.HorizontalWrapper>
                </S.Content>
            </S.Wrapper>
        </>
    )
};

export default InventoryUseModal;
