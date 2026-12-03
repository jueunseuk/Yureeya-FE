import * as S from "./styles";
import ThemeSelect from "@/components/layout/ThemeSelect";
import brandIcon from "@/assets/branding/favicon.svg";
import * as A from "@/apis/authentication";
import * as UBS from "@/apis/userBannerSetting";
import * as N from "@/apis/notification";
import {Swiper, SwiperSlide} from "swiper/react";
import {Pagination, Autoplay} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import bell from "@/assets/icon/user/bell.svg";
import signature_bell from "@/assets/icon/user/signature_bell.svg";
import banner from "@/assets/image/banner.png";
import useUserInfo from "@/hooks/localStorage";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import NotificationList from "@/components/modal/notificationList";

// eslint-disable-next-line react/prop-types -- HomeLayout owns the menu disclosure state.
const Banner = ({ menuOpen, menuButton, onMenuToggle }) => {
    const user = useUserInfo();
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const [imageData, setImageData] = useState([banner]);
    const [openNotificatinoModal, setOpenNotificationModal] = useState(false);
    const [bellStatus, setBellStatus] = useState(false);
    const [unreadCnt, setUnreadCnt] = useState(0);

    const handleNavigateHome = () => {
        navigate("/");
    };

    const handleRequestLogout = async () => {
        try {
            await A.requestLogout();
            localStorage.removeItem("userInfo");
            
            window.location.reload();
        } catch(error) {
            console.error('로그아웃 실패', error);
        } finally {
            window.location.reload();
        }
    };

    const fetchUnreadNotification = async () => {
        if(!user) return;
        try {
            const response = await N.getUnreadNotificationList();
            if(response.data.length > 0) {
                setBellStatus(true);
                setUnreadCnt(response.data.length);
            } else {
                setBellStatus(false);
                setUnreadCnt(0);
            }
        } catch(error) {

        }
    };

    const fetchBannerImages = async () => {
        if(!user) return;

        try {
            const response = await UBS.getUserBannerList({isActive: "true"});
            if (response?.data?.length > 0) {
                setImageData(() => [banner, ...response.data]);
            }
        } catch (error) {

        }
    };

    const patchNotification = async () => {
        if(!user) return;
        try {
            await N.patchReadNotification();
        } catch(error) {

        }
    };

    useEffect(() => {
        fetchUnreadNotification();
        fetchBannerImages();
    }, []);

    const handleClickNotification = () => {
        setOpenNotificationModal(true);
        fetchUnreadNotification();
        patchNotification();
    };

    const handleCloseNotification = () => {
        setOpenNotificationModal(false);
        setUnreadCnt(0);
        setBellStatus(false);
    };

    return (
        <>
            <S.Header>
                <S.HeaderInner>
                    <S.Brand to="/">
                        <img src={brandIcon} alt="" width="28" height="28" />
                        유리야
                    </S.Brand>
                    <S.MainNav aria-label="주요 메뉴">
                        <S.NavItem to="/" end>홈</S.NavItem>
                        <S.NavItem to="/free">커뮤니티</S.NavItem>
                        <S.NavItem to="/yureenote/albums">유리노트</S.NavItem>
                    </S.MainNav>
                    <S.Actions>
                        <ThemeSelect />
                        <S.MenuButton ref={menuButton} $size="small" $variant="ghost" aria-haspopup="dialog" aria-controls="community-menu" aria-expanded={menuOpen} onClick={onMenuToggle}>메뉴·검색</S.MenuButton>
                    </S.Actions>
                    <S.Account>
                        {user?.userId ? (
                            <>
                                <S.TextAction onClick={() => navigate("/mypage")}>{user.nickname}</S.TextAction>
                                <S.TextAction onClick={() => navigate("/setting")}>설정</S.TextAction>
                                <S.TextAction onClick={handleRequestLogout}>로그아웃</S.TextAction>
                                <S.NotificationButton aria-label={`알림 ${unreadCnt}개`} aria-expanded={openNotificatinoModal} onClick={handleClickNotification}>
                                    <img src={bellStatus ? signature_bell : bell} alt="" width="16" height="16" />
                                    {unreadCnt}
                                </S.NotificationButton>
                            </>
                        ) : (
                            <>
                                <S.TextAction onClick={() => navigate("/auth/login")}>로그인</S.TextAction>
                                <S.TextAction onClick={() => navigate("/auth/login")}>회원가입</S.TextAction>
                            </>
                        )}
                    </S.Account>
                    {openNotificatinoModal && <NotificationList onClose={handleCloseNotification} />}
                </S.HeaderInner>
            </S.Header>
            <S.Hero $visible={pathname === "/"} aria-label="최유리 팬 커뮤니티">
                <Swiper modules={[Pagination, Autoplay]}
                    loop={imageData.length > 1}
                    autoplay={{delay: "10000"}}
                    pagination={{clickable: true}}>
                    {imageData.map((img, idx) => (
                        <SwiperSlide key={idx}>
                            <S.BannerLink to="/" onClick={(event) => { event.preventDefault(); handleNavigateHome(); }} aria-label="유리야 홈">
                                <S.BannerImage src={typeof img === "string" ? img : img.imageUrl} alt={idx === 0 ? "해 질 무렵의 최유리" : ""} width="1080" height="500" />
                            </S.BannerLink>
                        </SwiperSlide>
                    ))}
                </Swiper>
                <S.Intro>
                    <p className="typo-label">팬 커뮤니티 유리야</p>
                    <h1>최유리</h1>
                    <nav aria-label="홈 바로가기">
                        <Link to="/new">게시글 보기 <span aria-hidden="true">↗</span></Link>
                        <Link to="/yureenote/albums">앨범 둘러보기 <span aria-hidden="true">↗</span></Link>
                    </nav>
                </S.Intro>
            </S.Hero>
        </>
    );
}

export default Banner;
