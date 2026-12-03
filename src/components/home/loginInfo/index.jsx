import * as U from "@/apis/user";
import * as A from "@/apis/authentication";
import * as S from "./styles";
import furnace from "@/assets/icon/user/furnace.svg";
import exp from "@/assets/icon/user/exp.svg";
import sand from "@/assets/icon/user/sand.svg";
import glass from "@/assets/icon/user/glass.svg";
import shop from "@/assets/icon/user/shop.svg";
import factory from "@/assets/icon/user/factory.svg";
import mypage from "@/assets/icon/user/mypage.svg";
import inventory from "@/assets/icon/user/inventory.svg";
import sandbox from "@/assets/icon/user/sandbox.svg";
import note from "@/assets/icon/user/note.svg";
import achievement from "@/assets/icon/user/achievement.svg";
import useUserInfo from "@/hooks/localStorage";
import ImageFullScreen from "@/components/modal/imageFullScreen";
import { formatDate } from "@/util/dateFormatter";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserProfileImage } from "@/common/func/UserProfile";

const LoginInfo = () => {
    const user = useUserInfo();
    const navigate = useNavigate();
    const [userAmount, setUserAmount] = useState({
        expCnt: 0,
        glass: 0,
        sand: 0,
        temperature: 0
    });
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

    const handleNavigateWrite = () => {
        navigate("/write/post");
    };

    const handleNavigateMyPage = () => {
        navigate("/mypage");
    };

    const handleNavigateCommunityControll = () => {
        navigate("/manage");
    };

    useEffect(() => {
        const fetchExp = async () => {
            if(!user) return;
            try {
                const response = await U.getUserSidebar();
                setUserAmount(response.data);
            } catch (error) {

            }
        };
    
        fetchExp();
    }, []);

    const handleRequestLogout = async () => {
        try {
            await A.requestLogout();
            localStorage.removeItem("userInfo");
            
            navigate("/");
        } catch(error) {
            
        } finally {
            window.location.reload();
        }
    };

    const handleNavigateMypage = () => {
        navigate("/mypage");
    };

    const handleNavigateCraftshop = () => {
        navigate("/user/craftshop");
    };

    const handleNavigateShop = () => {
        navigate("/user/shop");
    };

    const handleNavigateInventory = () => {
        navigate("/user/inventory");
    };

    const handleNavigateAchievement = () => {
        navigate("/user/achievement");
    };

    const handleNavigateSands = () => {
        alert("개발 예정입니다!")
        // navigate("/user/sands");
    };

    const handleNavigateNote = () => {
        navigate("/yureenote/albums");
    };

    const handleImageFullScreen = () => {
        setIsProfileModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsProfileModalOpen(false);
    };

    return (
        <S.Wrapper>
            <S.ProfileArea>
                {isProfileModalOpen && <ImageFullScreen onClose={handleCloseModal} profile={user.profileUrl}/>}
                <UserProfileImage user={user} width={"36px"} height={"36px"} radius={"50%"} />
                <S.VerticalWrapper>
                    <S.Text $size={"12px"} $weight={"300"}>{user.role}</S.Text>
                    <S.ProfileName type="button" $color={user.color} onClick={handleNavigateMypage}>{user.nickname ? user.nickname : user.name}</S.ProfileName>
                    <S.Text $size={"11px"} $color={"var(--color-text-secondary)"}>{formatDate(user.createdAt, 2)}</S.Text>
                </S.VerticalWrapper>
            </S.ProfileArea>
            <S.AccountDetails>
                <summary>내 정보 및 바로가기</summary>
                <S.IconArea>
                    <S.HorizontalWrapper $jc={"space-between"}>
                        <S.HorizontalWrapper $gap={"5px"} $jc={"space-between"}>
                            <S.Icon src={exp} />
                            <S.Text $size={"12px"}>경험치</S.Text>
                        </S.HorizontalWrapper>
                        <S.DotLine />
                        <S.Text $size={"12px"} $weight={"600"}>{userAmount.expCnt}</S.Text>
                    </S.HorizontalWrapper>
                    <S.HorizontalWrapper $jc={"space-between"}>
                        <S.HorizontalWrapper $gap={"5px"} $jc={"space-between"}>
                            <S.Icon src={glass} />
                            <S.Text $size={"12px"}>유리</S.Text>
                        </S.HorizontalWrapper>
                        <S.DotLine />
                        <S.Text $size={"12px"} $weight={"600"}>{userAmount.glass} 조각</S.Text>
                    </S.HorizontalWrapper>
                    <S.HorizontalWrapper $jc={"space-between"}>
                        <S.HorizontalWrapper $gap={"5px"} $jc={"space-between"}>
                            <S.Icon src={sand}/>
                            <S.Text $size={"12px"}>모래알</S.Text>
                        </S.HorizontalWrapper>
                        <S.DotLine />
                        <S.Text $size={"12px"} $weight={"600"}>{userAmount.sand} 알</S.Text>
                    </S.HorizontalWrapper>
                    <S.HorizontalWrapper $jc={"space-between"}>
                        <S.HorizontalWrapper $gap={"5px"} $jc={"space-between"}>
                            <S.Icon src={furnace}/>
                            <S.Text $size={"12px"}>활동 온도</S.Text>
                        </S.HorizontalWrapper>
                        <S.DotLine />
                        <S.Text $size={"12px"} $weight={"600"}>{userAmount.temperature} ℃</S.Text>
                    </S.HorizontalWrapper>
                </S.IconArea>
                <S.QuickLinks>
                    <S.ItemBox onClick={() => handleNavigateMyPage()} title="마이페이지로 이동">
                        <S.Icon src={mypage} />
                        <S.Text $size={"11px"} $weight={"600"}>마이페이지</S.Text>
                    </S.ItemBox>
                    <S.ItemBox onClick={() => handleNavigateCraftshop()} title="유리공방으로 이동">
                        <S.Icon src={factory} />
                        <S.Text $size={"11px"} $weight={"600"}>유리공방</S.Text>
                    </S.ItemBox>
                    <S.ItemBox onClick={() => handleNavigateShop()} title="유리상점으로 이동">
                        <S.Icon src={shop} />
                        <S.Text $size={"11px"} $weight={"600"}>유리상점</S.Text>
                    </S.ItemBox>
                    <S.ItemBox onClick={() => handleNavigateInventory()} title="인벤토리로 이동">
                        <S.Icon src={inventory} />
                        <S.Text $size={"11px"} $weight={"600"}>인벤토리</S.Text>
                    </S.ItemBox>
                    <S.ItemBox onClick={() => handleNavigateAchievement()} title="업적으로 이동">
                        <S.Icon src={achievement} />
                        <S.Text $size={"11px"} $weight={"600"}>업적</S.Text>
                    </S.ItemBox>
                    <S.ItemBox onClick={() => handleNavigateSands()} title="추가 예정">
                        <S.Icon src={sandbox} />
                        <S.Text $size={"11px"} $weight={"600"}>모래사장</S.Text>
                    </S.ItemBox>
                    {/* 임시로 여기에 둠 */}
                    <S.ItemBox onClick={() => handleNavigateNote()} title="유리노트로 이동">
                        <S.Icon src={note} />
                        <S.Text $size={"11px"} $weight={"600"}>유리노트</S.Text>
                    </S.ItemBox>
                </S.QuickLinks>
                <S.WriteButton $size="small" $variant="primary" onClick={handleNavigateWrite}>글쓰기</S.WriteButton>
                {(user.role === "ADMIN" || user.role === "MANAGER") &&
                    <S.WriteButton $size="small" onClick={handleNavigateCommunityControll}>커뮤니티 관리</S.WriteButton>
                }
                <S.LinkText type="button" onClick={handleRequestLogout}>로그아웃</S.LinkText>
            </S.AccountDetails>
        </S.Wrapper>
    );
}

export default LoginInfo;