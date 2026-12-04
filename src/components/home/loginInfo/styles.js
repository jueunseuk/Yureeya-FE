import styled from "styled-components";
import { Button } from "@/common/basic/FormControls";
import { media } from "@/styles/breakpoint";

export const Wrapper = styled.section`
    min-inline-size: 0;
    display: grid;
    gap: var(--spacing-3);
`;

export const ProfileArea = styled.div`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: var(--spacing-2);
`;

export const Identity = styled.div`
    display: grid;
    justify-items: start;
    gap: var(--spacing-1);
    min-inline-size: 0;
`;

export const ProfileName = styled.button`
    max-inline-size: 100%;
    padding: 0;
    border: 0;
    background: transparent;
    color: ${({ $color }) => $color || "var(--color-text-primary)"};
    font: var(--font-title-1);
    text-align: start;
    overflow-wrap: anywhere;
    cursor: pointer;

    &:hover { text-decoration: underline; }
`;

export const Meta = styled.p`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0 var(--spacing-1);
    color: var(--color-text-secondary);
    font: var(--font-caption);

    strong { color: var(--color-secondary); }
`;

export const Stats = styled.dl`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--spacing-1) var(--spacing-2);
    padding: var(--spacing-2);
    border-radius: var(--radius-sm);
    background: var(--color-surface-secondary);

    div { min-inline-size: 0; }
    dt {
        display: flex;
        align-items: center;
        gap: var(--spacing-1);
        color: var(--color-text-secondary);
        font: var(--font-caption);
    }

    dd {
        font: var(--font-title-2);
        font-variant-numeric: tabular-nums;
        overflow-wrap: anywhere;
    }

    ${media.mobile} { grid-template-columns: repeat(4, minmax(0, 1fr)); }
    ${media.desktop} { grid-template-columns: repeat(2, minmax(0, 1fr)); }
`;

export const Icon = styled.img.attrs({ alt: "" })`
    inline-size: 16px;
    block-size: 16px;
    object-fit: contain;
    flex: none;
`;

export const Actions = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-1);
`;

export const WriteButton = styled(Button).attrs({ $size: "small", $variant: "primary" })`
    flex: 1;
`;

export const Toggle = styled(Button).attrs({ $size: "small", $variant: "ghost" })`
    ${media.desktop} { display: none; }
`;

export const Shortcuts = styled.div`
    display: ${({ $expanded }) => $expanded ? "grid" : "none"};
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--spacing-3);

    ${media.desktop} { display: grid; }
`;

export const ShortcutGroup = styled.section`
    min-inline-size: 0;

    h3 {
        margin-block-end: var(--spacing-1);
        color: var(--color-text-secondary);
        font: var(--font-caption);
    }

    ul { list-style: none; }
`;

export const Shortcut = styled(Button).attrs({ $variant: "ghost", $size: "small" })`
    inline-size: 100%;
    min-inline-size: 0;
    justify-content: start;
    gap: var(--spacing-1);
    padding-inline: var(--spacing-1);
    color: var(--color-text-primary);
    text-align: start;
    overflow-wrap: anywhere;

    &[aria-current="page"] {
        background: var(--color-surface-active);
        color: var(--color-primary);
        font-weight: 700;
    }
`;

export const AccountActions = styled.div`
    display: flex;
    flex-wrap: wrap;
    grid-column: 1 / -1;
    gap: var(--spacing-1);
    padding-block-start: var(--spacing-1);
    border-block-start: 1px solid var(--color-divider);
`;
