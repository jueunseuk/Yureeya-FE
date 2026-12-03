import styled from "styled-components";

export const TableRegion = styled.div.attrs(({ "aria-label": label }) => ({ role: "region", tabIndex: 0, "aria-label": label ?? "목록 표", "data-table-region": "" }))`
    inline-size: 100%;
    max-inline-size: 100%;
    min-inline-size: 0;
    overflow-x: auto;
    overscroll-behavior-inline: contain;
    scrollbar-width: thin;

    > table {
        min-inline-size: ${({ $minWidth }) => $minWidth || "var(--table-min-width, 34rem)"};
    }
`;
