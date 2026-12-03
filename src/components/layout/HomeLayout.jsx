import { useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import styled from "styled-components";
import FloatingChatButton from "@/components/chat/floatingChatButton";
import useUserInfo from "@/hooks/localStorage";
import Banner from "@/components/home/banner";
import Search from "@/components/home/search";
import GuestInfo from "@/components/home/guestInfo";
import LoginInfo from "@/components/home/loginInfo";
import Board from "@/components/home/board";
import CommunityStatistic from "@/components/home/communityStatistic";
import { IconButton } from "@/common/basic/FormControls";
import { useOverlay } from "@/common/basic/useOverlay";
import { breakpoint, media } from "@/styles/breakpoint";

const HomeLayout = () => {
    const user = useUserInfo();
    const location = useLocation();
    const menuButton = useRef(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = () => setMenuOpen(false);
    const drawer = useOverlay(menuOpen, closeMenu, menuButton);

    useEffect(() => {
        setMenuOpen(false);
    }, [location]);

    useEffect(() => {
        const desktop = window.matchMedia(`(min-width: ${breakpoint.desktop})`);
        const handleDesktop = (event) => {
            if (event.matches) setMenuOpen(false);
        };
        desktop.addEventListener("change", handleDesktop);
        return () => desktop.removeEventListener("change", handleDesktop);
    }, []);

    return (
        <div>
            <SkipLink href="#main-content" onClick={(event) => {
                event.preventDefault();
                document.getElementById("main-content")?.focus();
            }}>본문으로 건너뛰기</SkipLink>
            <Banner menuOpen={menuOpen} menuButton={menuButton} onMenuToggle={() => setMenuOpen((open) => !open)} />
            <Grid>
                <Backdrop $open={menuOpen} onClick={closeMenu} aria-hidden="true" />
                <Sidebar id="community-menu" ref={drawer} $open={menuOpen} role={menuOpen ? "dialog" : undefined} aria-modal={menuOpen ? true : undefined} aria-label="커뮤니티 메뉴" tabIndex={-1}>
                    <DrawerHeader>
                        <h2 className="typo-title-1">커뮤니티 메뉴</h2>
                        <IconButton data-initial-focus aria-label="메뉴 닫기" onClick={closeMenu}><span aria-hidden="true">×</span></IconButton>
                    </DrawerHeader>
                    <MenuContent>
                        <Account>{user && user.userId ? <LoginInfo /> : <GuestInfo />}</Account>
                        <Search />
                        <Board />
                        <Statistics>
                            <summary>커뮤니티 통계</summary>
                            <CommunityStatistic />
                        </Statistics>
                    </MenuContent>
                </Sidebar>
                <Main id="main-content" tabIndex={-1}>
                    <Outlet />
                </Main>
            </Grid>
            <FloatingChatButton />
        </div>
    );
};

export default HomeLayout;

const SkipLink = styled.a`
    position: fixed;
    inset: var(--spacing-2) auto auto var(--spacing-2);
    transform: translateY(-200%);
    padding: var(--spacing-3) var(--spacing-4);
    background: var(--color-surface);
    z-index: var(--z-index-tooltip);

    &:focus { transform: none; }
`;

const Grid = styled.div`
    inline-size: min(100%, var(--layout-content-max-width));
    margin-inline: auto;
    padding: var(--spacing-4) var(--layout-gutter) var(--layout-section-gap);
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: start;

    ${media.desktop} {
        grid-template-columns: var(--layout-sidebar-width) minmax(0, 1fr);
        gap: var(--spacing-8);
        padding-block-start: var(--spacing-8);
    }
`;

const Backdrop = styled.div`
    position: fixed;
    inset: 0;
    z-index: var(--z-index-overlay);
    background: var(--color-overlay);
    opacity: ${({ $open }) => $open ? 1 : 0};
    visibility: ${({ $open }) => $open ? "visible" : "hidden"};
    transition: opacity var(--transition-normal), visibility var(--transition-normal);

    ${media.desktop} { display: none; }
`;

const Sidebar = styled.aside`
    min-inline-size: 0;
    display: flex;
    flex-direction: column;
    position: fixed;
    inset-block: 0;
    inset-inline-end: 0;
    inline-size: min(100%, 26rem);
    z-index: var(--z-index-modal);
    background: var(--color-surface);
    border-inline-start: 1px solid var(--color-border);
    visibility: ${({ $open }) => $open ? "visible" : "hidden"};
    opacity: ${({ $open }) => $open ? 1 : 0};
    clip-path: inset(0 0 0 ${({ $open }) => $open ? "0" : "100%"});
    transition: clip-path var(--transition-slow), opacity var(--transition-normal), visibility 0s ${({ $open }) => $open ? "0s" : "var(--duration-slow)"};
    &:focus { outline: none; }

    ${media.desktop} {
        position: static;
        inline-size: auto;
        visibility: visible;
        opacity: 1;
        transition: none;
        z-index: auto;
        clip-path: none;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
    }
`;

const DrawerHeader = styled.div`
    display: flex;
    flex: none;
    justify-content: space-between;
    align-items: center;
    gap: var(--spacing-2);
    padding: max(var(--spacing-1), env(safe-area-inset-top)) max(var(--spacing-3), env(safe-area-inset-right)) var(--spacing-1) var(--spacing-4);
    border-block-end: 1px solid var(--color-divider);

    span { font-size: 1.5rem; }

    ${media.desktop} { display: none; }
`;

const MenuContent = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-3);
    min-block-size: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: var(--spacing-3) max(var(--spacing-4), env(safe-area-inset-right)) max(var(--spacing-4), env(safe-area-inset-bottom)) max(var(--spacing-4), env(safe-area-inset-left));

    ${media.desktop} { padding: var(--spacing-3); overflow: visible; }
`;

const Account = styled.div`
    min-inline-size: 0;
    padding-block-end: var(--spacing-3);
    border-block-end: 1px solid var(--color-divider);
`;

const Statistics = styled.details`
    order: 3;
    border-block-start: 1px solid var(--color-divider);

    summary {
        padding-block: var(--spacing-2);
        color: var(--color-text-secondary);
        font: var(--font-label);
        cursor: pointer;
    }
`;

const Main = styled.main`
    min-inline-size: 0;
    display: flex;
    flex-direction: column;
    gap: var(--layout-section-gap);
    overflow-wrap: anywhere;
`;
