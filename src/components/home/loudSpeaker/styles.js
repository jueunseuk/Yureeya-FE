import styled from "styled-components";
import { sectionHeading, summaryTable, summaryRow, sectionAction } from "../sectionStyles";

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

export const TooltipWrapper = styled.div`
    position: relative;
    display: inline-block;

    &:hover span {
        visibility: visible;
        opacity: 1;
    }
`;

export const TooltipText = styled.span`
    position: absolute;
    bottom: 120%;
    left: 50%;
    transform: translateX(-50%);
    background-color: var(--color-surface);
    color: white;
    padding: 15px;
    border: 1px solid #9C9589;
    border-radius: 4px;
    white-space: nowrap;
    z-index: 1;

    opacity: 0;
    visibility: hidden;
    transition: opacity 0.3s ease;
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
