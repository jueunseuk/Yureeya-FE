import { css } from "styled-components";
import { media } from "@/styles/breakpoint";

export const sectionHeading = css`
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--spacing-2);
    min-block-size: var(--control-target);
    padding: var(--spacing-2) 0;
    border-block-end: 1px solid var(--color-border-strong);
    color: var(--color-text-primary);

    h2 {
        font: var(--font-heading-3);
        word-break: keep-all;
    }

    button {
        min-block-size: var(--control-target);
    }
`;

export const sectionAction = css`
    border: 0;
    background: transparent;
    padding-inline: var(--spacing-2);
    color: var(--color-link);
    cursor: pointer;

    &:hover { text-decoration: underline; }
`;

export const summaryRow = css`
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto auto;
    align-items: center;
    padding: var(--table-cell-block) var(--table-cell-inline);
    border-block-end: 1px solid var(--color-divider);
    block-size: auto;
    column-gap: var(--spacing-2);

    > td {
        padding: 0;
        border-block-end: 0;
    }

    > td:nth-child(2) {
        grid-row: 1;
        grid-column: 1 / -1;
        font-weight: 600;
    }

    > td:only-child { grid-column: 1 / -1; }

    ${media.tablet} {
        display: table-row;
        padding: 0;
        block-size: var(--table-row-height);
        border-block-end: 0;
        > td { border-block-end: 1px solid var(--color-divider); padding: var(--table-cell-block) var(--table-cell-inline); }
    }
`;
