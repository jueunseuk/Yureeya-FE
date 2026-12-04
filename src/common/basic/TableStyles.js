import styled, { css } from "styled-components";
import { media } from "@/styles/breakpoint";

export const tableStyles = css`
    inline-size: 100%;
    min-inline-size: 0;
    border-collapse: collapse;
    border-block: 1px solid var(--color-divider);
    color: var(--color-text-primary);
    text-align: start;
    font: var(--font-content-2);

    &[data-table-density="compact"] {
        --table-cell-block: var(--spacing-1);
        --table-row-height: 2rem;
    }

    :where(thead) {
        background: var(--color-surface-secondary);
        color: var(--color-text-secondary);
    }

    :where(th, td) {
        padding: var(--table-cell-block) var(--table-cell-inline);
        vertical-align: middle;
        overflow-wrap: anywhere;
        border: 0;
        border-block-end: 1px solid var(--color-divider);
    }

    :where(thead th) {
        font: var(--font-label);
        font-weight: 600;
    }

    :where(tbody > tr) {
        block-size: var(--table-row-height);
    }

    &[data-table-interactive] :where(tbody > tr) {
        transition: background-color var(--transition-fast);

        &:hover, &:focus-within { background-color: var(--color-surface-hover); }
    }

    [data-numeric] {
        text-align: end;
        font-variant-numeric: tabular-nums;
    }

    [data-table-state] {
        padding: var(--spacing-6) var(--spacing-3);
        color: var(--color-text-secondary);
        text-align: center;
    }

    [data-table-action] {
        color: var(--color-link);
        cursor: pointer;
        text-underline-offset: 0.15em;

        &:hover, &:focus-visible { text-decoration: underline; }
    }
`;

export const Table = styled.table.attrs({ "data-table": "" })`
    ${tableStyles}
`;

export const TableRow = styled.tr`
    &[data-current] { background: var(--color-primary-subtle); }
`;

export const TableHeadCell = styled.th`
    text-align: ${({ $align }) => $align || "start"};
`;

export const TableCell = styled.td`
    text-align: ${({ $align }) => $align || "start"};
    color: ${({ $color }) => $color || "inherit"};
    font-size: ${({ $size }) => $size || "inherit"};
    font-weight: ${({ $weight }) => $weight || "inherit"};
`;

export const TableAction = styled.button.attrs({ type: "button" })`
    max-inline-size: 100%;
    min-block-size: var(--control-small);
    border: 0;
    background: transparent;
    color: var(--color-link);
    text-align: start;
    font: inherit;
    overflow-wrap: anywhere;
    cursor: pointer;

    &:hover { text-decoration: underline; text-underline-offset: 0.15em; }
`;

export const TableState = styled.div`
    padding: var(--spacing-6) var(--spacing-3);
    text-align: center;
    color: var(--color-text-secondary);
    font: var(--font-content-2);
    border-block: 1px solid var(--color-divider);
`;

export const TableStateCell = styled(TableCell)`
    padding: var(--spacing-6) var(--spacing-3);
    text-align: center;
    color: var(--color-text-secondary);
`;

export const stackedTable = css`
    &, tbody { display: block; }
    colgroup { display: none; }
    thead {
        position: absolute;
        inline-size: 1px;
        block-size: 1px;
        overflow: hidden;
        clip-path: inset(50%);
    }

    ${media.tablet} {
        display: table;
        table-layout: fixed;
        colgroup { display: table-column-group; }
        tbody { display: table-row-group; }
        thead {
            display: table-header-group;
            position: static;
            inline-size: auto;
            block-size: auto;
            overflow: visible;
            clip-path: none;
        }
    }
`;
