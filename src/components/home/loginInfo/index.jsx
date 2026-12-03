import * as U from "@/apis/user";
import * as A from "@/apis/authentication";
import * as S from "./styles";
import { Button } from "@/common/basic/FormControls";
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
import { useEffect, useId, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { UserProfileImage } from "@/common/func/UserProfile";

const LoginInfo = () => {
    const user = useUserInfo();
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const shortcutId = useId();
    const [expanded, setExpanded] = useState(false);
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

    const stats = [
        { label: "경험치", icon: exp, value: userAmount.expCnt },
        { label: "유리", icon: glass, value: userAmount.glass, unit: "조각" },
        { label: "모래알", icon: sand, value: userAmount.sand, unit: "알" },
        { label: "활동 온도", icon: furnace, value: userAmount.temperature, unit: "℃" },
    ];
    const shortcutGroups = [
        { label: "내 활동", items: [
            { label: "마이페이지", icon: mypage, path: "/mypage", action: handleNavigateMyPage },
            { label: "인벤토리", icon: inventory, path: "/user/inventory", action: handleNavigateInventory },
            { label: "업적", icon: achievement, path: "/user/achievement", action: handleNavigateAchievement },
        ] },
        { label: "둘러보기", items: [
            { label: "유리노트", icon: note, path: "/yureenote/albums", action: handleNavigateNote },
            { label: "유리공방", icon: factory, path: "/user/craftshop", action: handleNavigateCraftshop },
            { label: "유리상점", icon: shop, path: "/user/shop", action: handleNavigateShop },
            { label: "모래사장", icon: sandbox, action: handleNavigateSands, title: "추가 예정" },
        ] },
    ];

    return (
        <S.Wrapper aria-label="내 계정">
            <S.ProfileArea>
                {isProfileModalOpen && <ImageFullScreen onClose={handleCloseModal} profile={user.profileUrl} />}
                <UserProfileImage user={user} width="36px" height="36px" radius="50%" />
                <S.Identity>
                    <S.ProfileName type="button" $color={user.color} onClick={handleNavigateMypage}>{user.nickname ? user.nickname : user.name}</S.ProfileName>
                    <S.Meta><strong>{user.role}</strong><span>·</span><span>가입 {formatDate(user.createdAt, 2)}</span></S.Meta>
                </S.Identity>
            </S.ProfileArea>
            <S.Stats aria-label="활동 정보">
                {stats.map(({ label, icon, value, unit }) => (
                    <div key={label}>
                        <dt><S.Icon src={icon} />{label}</dt>
                        <dd>{value}{unit && <> {unit}</>}</dd>
                    </div>
                ))}
            </S.Stats>
            <S.Actions>
                <S.WriteButton onClick={handleNavigateWrite}>글쓰기</S.WriteButton>
                <S.Toggle aria-expanded={expanded} aria-controls={shortcutId} onClick={() => setExpanded((value) => !value)}>
                    바로가기 <span aria-hidden="true">{expanded ? "−" : "+"}</span>
                </S.Toggle>
            </S.Actions>
            <S.Shortcuts id={shortcutId} $expanded={expanded}>
                {shortcutGroups.map((group) => (
                    <S.ShortcutGroup key={group.label}>
                        <h3>{group.label}</h3>
                        <ul>
                            {group.items.map(({ label, icon, path, action, title }) => (
                                <li key={label}>
                                    <S.Shortcut onClick={action} title={title} aria-current={path === pathname ? "page" : undefined}>
                                        <S.Icon src={icon} /><span>{label}</span>
                                    </S.Shortcut>
                                </li>
                            ))}
                        </ul>
                    </S.ShortcutGroup>
                ))}
                <S.AccountActions>
                    {(user.role === "ADMIN" || user.role === "MANAGER") && <Button $size="small" $variant="ghost" aria-current={pathname === "/manage" ? "page" : undefined} onClick={handleNavigateCommunityControll}>커뮤니티 관리</Button>}
                    <Button $size="small" $variant="ghost" onClick={handleRequestLogout}>로그아웃</Button>
                </S.AccountActions>
            </S.Shortcuts>
        </S.Wrapper>
    );
};

export default LoginInfo;
