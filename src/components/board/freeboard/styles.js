import { stackedTable, Table as SharedTable, TableHeadCell, TableRow, TableCell, TableState, TableAction } from "@/common/basic/TableStyles";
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

export const Table = styled(SharedTable)`
    ${stackedTable}
`;

export const Field = styled(TableHeadCell)`
    width: 4rem;
    &:nth-child(2) { width: auto; }
    &:nth-child(3) { width: 19%; }
    &:nth-child(4) { width: 16%; }
`;

export const Row = styled(TableRow)`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: center;
    column-gap: var(--spacing-3);
    padding: var(--table-cell-block) var(--table-cell-inline);
    border-block-end: 1px solid var(--color-divider);
    block-size: auto;

    > td { border-block-end: 0; padding: 0; }

    ${media.tablet} {
        display: table-row;
        padding: 0;
        block-size: var(--table-row-height);
        > td { border-block-end: 1px solid var(--color-divider); padding: var(--table-cell-block) var(--table-cell-inline); }
    }
`;

export const Column = styled(TableCell)`
    &[data-field="title"] { grid-area: 1 / 1 / 2 / -1; }
    &[data-field="author"] { grid-area: 2 / 1 / 3 / 2; }
    &[data-field="date"] { grid-area: 2 / 2 / 3 / -1; }
    &[data-field="number"] { position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); }

    &[data-field="views"]::before { content: "조회 "; }
    &[data-emphasis="red"] { color: var(--color-danger-fg); font-weight: 700; }
    &[data-emphasis="orange"] { color: var(--color-warning-fg); font-weight: 600; }
    &[data-field="empathy"]::before { content: "추천 "; }

    ${media.tablet} {
        padding-inline: var(--spacing-2);
        &[data-field="number"] { position: static; inline-size: auto; block-size: auto; overflow: visible; clip-path: none; }
        &[data-field="views"]::before, &[data-field="empathy"]::before { content: none; }
    }
`;

export const Action = styled(TableAction)`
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

export const Empty = TableState;
