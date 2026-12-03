import styled from "styled-components";

export const TableRegion = styled.div.attrs(({ "aria-label": label }) => ({ role: "region", tabIndex: 0, "aria-label": label ?? "목록 표" }))`
    inline-size: 100%;
    max-inline-size: 100%;
    min-inline-size: 0;
    overflow: auto;
    overscroll-behavior-inline: contain;
    border-block: 1px solid var(--color-divider);
    scrollbar-width: thin;

    table {
        inline-size: 100%;
        min-inline-size: var(--table-min-width, 34rem);
    }

    th {
        background: var(--color-surface-secondary);
        color: var(--color-text-primary);
        overflow-wrap: anywhere;
    }

    td { overflow-wrap: anywhere; }
`;
