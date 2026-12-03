import styled from "styled-components";
import { Pagination, PageButton } from "@/common/basic/NavigationControls";
import { media } from "@/styles/breakpoint";

export const Wrapper = styled.section`
    min-inline-size: 0;
`;

export const Heading = styled.header`
    display: grid;
    gap: var(--spacing-2);
    padding-block-end: var(--spacing-5);

    p { color: var(--color-text-secondary); }
`;

export const Table = styled.table`
    inline-size: 100%;
    text-align: start;
    border-collapse: collapse;
    border-block-start: 2px solid var(--color-primary);

    &, tbody { display: block; }
    thead {
        position: absolute;
        inline-size: 1px;
        block-size: 1px;
        clip-path: inset(50%);
        overflow: hidden;
    }

    ${media.tablet} {
        display: table;
        table-layout: fixed;

        tbody { display: table-row-group; }
        thead {
            display: table-header-group;
            position: static;
            inline-size: auto;
            block-size: auto;
            clip-path: none;
            overflow: visible;
        }
    }
`;

export const Field = styled.th`
    padding: var(--spacing-3) var(--spacing-2);
    border-block-end: 1px solid var(--color-border);
    background: var(--color-surface-secondary);
    color: var(--color-text-secondary);
    text-align: start;
    font: var(--font-label);

    width: 4rem;
    &:nth-child(2) { width: auto; }
    &:nth-child(3) { width: 19%; }
    &:nth-child(4) { width: 16%; }
`;

export const Row = styled.tr`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: center;
    column-gap: var(--spacing-3);
    padding: var(--spacing-2) var(--spacing-3);
    border-block-end: 1px solid var(--color-divider);
    background: var(--color-surface);

    &:hover, &:focus-within { background: var(--color-surface-hover); }

    ${media.tablet} {
        display: table-row;
        padding: 0;
    }
`;

export const Column = styled.td`
    color: var(--color-text-secondary);
    font: var(--font-caption);
    overflow-wrap: anywhere;

    &[data-field="title"] { grid-area: 1 / 1 / 2 / -1; }
    &[data-field="author"] { grid-area: 2 / 1 / 3 / 2; }
    &[data-field="date"] { grid-area: 2 / 2 / 3 / -1; }
    &[data-field="number"] { display: none; }

    &[data-field="views"]::before { content: "조회 "; }
    &[data-emphasis="red"] { color: var(--color-danger-fg); font-weight: 700; }
    &[data-emphasis="orange"] { color: var(--color-warning-fg); font-weight: 600; }
    &[data-field="empathy"]::before { content: "추천 "; }

    ${media.tablet} {
        padding-inline: var(--spacing-2);
        &[data-field="number"] { display: table-cell; }
        &[data-field="views"]::before, &[data-field="empathy"]::before { content: none; }
    }
`;

export const Action = styled.button`
    min-block-size: var(--control-target);
    max-inline-size: 100%;
    border: 0;
    background: transparent;
    text-align: start;
    overflow-wrap: anywhere;
    color: var(--color-text-secondary);
    font: var(--font-content-2);
    cursor: pointer;

    &:hover { color: var(--color-primary); text-decoration: underline; }

    &[data-title] {
        color: var(--color-text-primary);
        font: var(--font-title-2);
    }

    ${media.tablet} { min-block-size: 52px; }
`;

export const CommentCount = styled.span`
    margin-inline-start: var(--spacing-2);
    color: var(--color-primary);
    font: var(--font-label);
    white-space: nowrap;
`;

export { Pagination, PageButton };

export const Empty = styled.p`
    padding: var(--spacing-8) var(--spacing-3);
    text-align: center;
    border-block: 1px solid var(--color-divider);
    color: var(--color-text-secondary);
`;
