import styled from "styled-components";
import { NavLink } from "react-router-dom";
import { media } from "@/styles/breakpoint";

export const Wrapper = styled.nav`
    display: grid;
    gap: var(--spacing-2);
    min-inline-size: 0;
`;

export const BoardBox = styled.div`
    display: grid;
    gap: var(--spacing-1);
`;

export const Title = styled.h2`
    display: flex;
    gap: var(--spacing-2);
    align-items: center;
    color: var(--color-text-secondary);
    font: var(--font-label);
`;

export const DesktopTitle = styled(Title)`
    display: none;
    ${media.desktop} { display: flex; }
`;

export const GroupToggle = styled.button`
    display: flex;
    align-items: center;
    gap: var(--spacing-2);
    min-block-size: var(--control-target);
    border: 0;
    border-block-end: 1px solid var(--color-divider);
    background: var(--color-surface);
    color: var(--color-text-primary);
    font: var(--font-title-2);
    cursor: pointer;

    &[data-active="true"] { color: var(--color-primary); }
    span:last-child { margin-inline-start: auto; }
    &:hover { background: var(--color-surface-hover); }
    ${media.desktop} { display: none; }
`;

export const SubBoardBox = styled.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--spacing-1);

    &[data-collapsed="true"] { display: none; }

    ${media.desktop} {
        grid-template-columns: minmax(0, 1fr);
        gap: 0;
        &[data-collapsed="true"] { display: grid; }
    }
`;

export const BoardLink = styled(NavLink)`
    min-block-size: var(--control-target);
    display: flex;
    align-items: center;
    gap: var(--spacing-1);
    border-radius: var(--radius-sm);
    padding: var(--spacing-1) var(--spacing-2);
    color: var(--color-text-primary);
    font: var(--font-content-2);
    text-decoration: none;
    overflow-wrap: anywhere;

    &:hover { background: var(--color-surface-hover); }

    &[aria-current="page"] {
        background: var(--color-surface-active);
        color: var(--color-primary);
        font-weight: 700;
    }

    ${media.desktop} { min-block-size: var(--control-small); }
`;

export const Contour = styled.hr`
    border: none;
    border-block-start: 1px solid var(--color-divider);
    margin-block: var(--spacing-1);
`;

export const IconArea = styled.img`
    inline-size: 15px;
    block-size: 15px;
    flex: none;
    object-fit: contain;
`;
