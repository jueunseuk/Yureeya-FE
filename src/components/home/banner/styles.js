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
    max-inline-size: min(49vw, 230px);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0 var(--spacing-1);
    min-inline-size: 0;

    ${media.desktop} { max-inline-size: 380px; }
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
    grid-template-columns: minmax(0, 1fr);
    max-inline-size: calc(var(--layout-content-max-width) - 2 * var(--layout-gutter));
    margin: var(--spacing-5) var(--layout-gutter) 0;
    background: var(--color-primary-subtle);
    border-radius: var(--radius-lg);
    overflow: hidden;

    ${media.tablet} {
        grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.6fr);
    }

    ${media.desktop} {
        display: ${({ $visible }) => $visible ? "grid" : "none"};
        margin-block-start: var(--spacing-8);
    }
    ${media.wide} { margin-inline: auto; }

    @media (prefers-reduced-motion: reduce) {
        .swiper-wrapper { transition-duration: 0ms !important; }
    }

    .swiper {
        inline-size: 100%;
        min-inline-size: 0;
        --swiper-pagination-color: var(--neutral-0);
        --swiper-pagination-bullet-inactive-color: var(--neutral-0);
        --swiper-pagination-bullet-inactive-opacity: 0.6;
    }
`;

export const Intro = styled.div`
    display: grid;
    align-content: center;
    justify-items: start;
    gap: var(--spacing-3);
    color: var(--color-text-primary);
    padding: clamp(1.25rem, 4vw, 3rem);

    p { color: var(--color-primary); }

    a {
        margin-block-start: var(--spacing-2);
        display: inline-flex;
        align-items: center;
        gap: var(--spacing-1);
    }
`;

export const BannerLink = styled(Link)`
    display: block;
    aspect-ratio: 1080 / 500;
    background: var(--color-surface-secondary);

    &:focus-visible { outline-offset: -4px; }
`;

export const BannerImage = styled.img`
    display: block;
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
`;
