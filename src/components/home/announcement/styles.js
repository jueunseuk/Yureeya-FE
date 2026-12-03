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
    min-height: 32.5px;
    border-collapse: collapse;
    border-top: 1px solid var(--color-border);
`;

export const Row = styled.tr`
    ${summaryRow}
    border-top: 1px solid var(--color-divider);
    background-color: var(--color-primary-subtle);

    &:hover {
        background-color: var(--color-surface);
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
