import styled from "styled-components";
import { Link, NavLink } from "react-router-dom";
import { Button } from "@/common/basic/FormControls";
import { media } from "@/styles/breakpoint";

export const Header = styled.header`
    border-bottom: 1px solid var(--color-border);
    background: var(--color-surface);
`;

export const HeaderInner = styled.div`
    position: relative;
    inline-size: min(100%, var(--layout-content-max-width));
    min-block-size: var(--layout-header-height);
    margin-inline: auto;
    padding: var(--spacing-2) var(--layout-gutter) 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas: "brand tools" "nav account";
    align-items: center;
    gap: 0 var(--spacing-2);

    ${media.desktop} {
        display: flex;
        flex-wrap: wrap;
        min-block-size: 72px;
        padding-block: var(--spacing-2);
        gap: var(--spacing-4);
    }
`;

export const Brand = styled(Link)`
    grid-area: brand;
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-2);
    min-block-size: var(--control-target);
    color: var(--color-text-primary);
    font: var(--font-heading-3);
    text-decoration: none;
    white-space: nowrap;
    margin-inline-end: auto;

    img {
        inline-size: 28px;
        block-size: 28px;
    }

    ${media.desktop} { margin-inline-end: 0; }
`;

export const MainNav = styled.nav`
    grid-area: nav;
    min-inline-size: 0;
    display: flex;
    align-items: stretch;
    gap: clamp(0.5rem, 3vw, 1.25rem);
    min-block-size: var(--control-target);

    ${media.desktop} {
        margin-inline-start: var(--spacing-4);
        inline-size: auto;
        margin-inline-end: auto;
        gap: var(--spacing-6);
    }
`;

export const NavItem = styled(NavLink)`
    display: flex;
    align-items: center;
    border-block-end: 2px solid transparent;
    font: var(--font-label);
    color: var(--color-text-secondary);
    text-decoration: none;

    &:hover, &[aria-current="page"] {
        color: var(--color-primary);
    }

    &[aria-current="page"] {
        border-block-end-color: var(--color-primary);
        font-weight: 700;
    }
`;

export const Actions = styled.div`
    grid-area: tools;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-1) var(--spacing-2);
    min-inline-size: 0;

`;

export const Account = styled.div`
    grid-area: account;
    justify-content: flex-end;
    inline-size: min(52vw, 16rem);
    display: flex;
    align-items: center;
    gap: 0 var(--spacing-1);
    min-inline-size: 0;

    > button { flex: none; white-space: nowrap; }

    ${media.desktop} { inline-size: auto; max-inline-size: 24rem; }
`;

export const TextAction = styled.button`
    max-inline-size: 100%;
    padding: var(--spacing-1);
    min-block-size: var(--control-target);
    border: none;
    background: transparent;
    color: var(--color-text-secondary);
    font: var(--font-label);
    overflow-wrap: anywhere;
    cursor: pointer;

    &:hover {
        color: var(--color-primary);
        text-decoration: underline;
    }
`;

export const AccountName = styled(TextAction)`
    && { flex: 0 1 auto; }
    min-inline-size: 0;
    overflow: hidden;
    text-overflow: ellipsis;
`;

export const MenuButton = styled(Button)`
    ${media.desktop} { display: none; }
`;

export const NotificationButton = styled(TextAction)`
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-1);

    img { inline-size: 16px; }
`;

export const Hero = styled.section`
    display: ${({ $visible }) => $visible ? "grid" : "none"};
    grid-template: "cover" minmax(0, 1fr) / minmax(0, 1fr);
    position: relative;
    isolation: isolate;
    max-inline-size: calc(var(--layout-content-max-width) - 2 * var(--layout-gutter));
    margin: var(--spacing-3) var(--layout-gutter) 0;
    overflow: hidden;
    background: var(--neutral-950);

    ${media.desktop} { margin-block-start: var(--spacing-4); }
    ${media.wide} { margin-inline: auto; }

    .swiper {
        grid-area: cover;
        inline-size: 100%;
        min-inline-size: 0;
        --swiper-pagination-color: var(--neutral-0);
        --swiper-pagination-bullet-inactive-color: var(--neutral-0);
        --swiper-pagination-bullet-inactive-opacity: 0.6;
        --swiper-pagination-bottom: var(--spacing-2);
    }

    @media (prefers-reduced-motion: reduce) {
        .swiper-wrapper { transition-duration: 0ms !important; }
    }
`;

export const Intro = styled.div`
    grid-area: cover;
    z-index: 2;
    align-self: end;
    display: grid;
    justify-items: start;
    gap: var(--spacing-1);
    padding: clamp(1rem, 4vw, 3rem);
    color: var(--neutral-0);
    pointer-events: none;

    h1 {
        font-size: clamp(2rem, 5vw, 3.75rem);
        font-weight: 700;
        line-height: 1.05;
        letter-spacing: -0.045em;
    }

    nav {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: var(--spacing-3);
        margin-block-start: var(--spacing-1);
    }

    a {
        display: inline-flex;
        align-items: center;
        gap: var(--spacing-1);
        min-block-size: var(--control-small);
        color: inherit;
        font: var(--font-label);
        pointer-events: auto;
        text-underline-offset: 0.2em;
        text-decoration-color: rgb(255 255 255 / 65%);
    }

    a:hover { text-decoration-color: currentColor; }
    a:focus-visible { outline-color: var(--primary-200); }
`;

export const BannerLink = styled(Link)`
    display: block;
    position: relative;
    block-size: clamp(12.5rem, 29vw, 22rem);
    background: var(--neutral-900);

    &::after {
        content: "";
        position: absolute;
        inset: 0;
        background: linear-gradient(90deg, rgb(16 23 28 / 88%), rgb(16 23 28 / 53%) 34%, transparent 71%),
            linear-gradient(0deg, rgb(16 23 28 / 54%), transparent 47%);
        pointer-events: none;
    }

    &:focus-visible { outline-offset: -4px; outline-color: var(--primary-200); }
`;

export const BannerImage = styled.img`
    display: block;
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
    object-position: 63% 49%;
    ${media.tablet} { object-position: 63% 39%; }
`;
