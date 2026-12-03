import styled from "styled-components";
import { sectionHeading, sectionAction, summaryTable, summaryRow } from "../sectionStyles";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
`;

export const TitleArea = styled.div`
    ${sectionHeading}
    flex-wrap: wrap;
`;

export const Text = styled.div`
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
`;

export const Table = styled.table`
    ${summaryTable}
    table-layout: fixed;
    font: var(--font-content-2);
    width: 100%;
    border-collapse: collapse;
    border-top: 1px solid var(--color-border);
`;

export const Row = styled.tr`
    ${summaryRow}
    border-top: 1px solid var(--color-divider);

    &:hover {
        background-color:var(--color-surface-hover);
    }
`;

export const FirstColumn = styled.td`
    overflow-wrap: anywhere;
    padding: 8px;
    text-align: ${({$align}) => $align || "center"};
`;

export const Column = styled.td`
    overflow-wrap: anywhere;
    padding: 8px;
    text-align: ${({$align}) => $align || "center"};
`;

export const Comment = styled.span`
    padding: 1px 4px;
    margin-left: 5px;
    font-size: 10px;
    color: red;
    border: 1px solid var(--color-border);
    border-radius: 5px;
`;
export const Action = styled.button`
    ${sectionAction}
    font: var(--font-label);
    &[aria-pressed="true"] { font-weight: 700; text-decoration: underline; }
`;

export const RowAction = styled.button`
    ${sectionAction}
    padding-inline: 0;
    max-inline-size: 100%;
    text-align: start;
    overflow-wrap: anywhere;
    font: inherit;
    color: inherit;
`;
