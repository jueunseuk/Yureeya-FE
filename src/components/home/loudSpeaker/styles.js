import { stackedTable, Table as SharedTable, TableRow, TableCell } from "@/common/basic/TableStyles";
import styled from "styled-components";
import { IconButton } from "@/common/basic/FormControls";
import { sectionHeading, summaryRow, sectionAction } from "../sectionStyles";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
`;

export const TitleArea = styled.div`
    ${sectionHeading}
    position: relative;
    flex-wrap: wrap;
`;

export const Text = styled.div`
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
`;

export const Table = styled(SharedTable)`
    ${stackedTable}
`;

export const Row = styled(TableRow)`
    ${summaryRow}
`;

export const FirstColumn = styled(TableCell)`
    overflow-wrap: anywhere;
`;

export const Column = styled(TableCell)`
    overflow-wrap: anywhere;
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
    margin-inline-start: auto;

    &:hover [role="tooltip"], &:focus-within [role="tooltip"] {
        visibility: visible;
        opacity: 1;
    }
`;

export const TooltipButton = styled(IconButton)`
    img { inline-size: var(--spacing-4); }
`;

export const TooltipText = styled.div`
    position: absolute;
    inset-block-start: 100%;
    inset-inline-end: 0;
    inline-size: min(100%, 20rem);
    z-index: 1;
    visibility: hidden;
    opacity: 0;
    padding: var(--spacing-3);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    background: var(--color-surface);
    color: var(--color-text-primary);
    font: var(--font-content-2);
    transition: opacity var(--transition-fast);

    p { margin-block-start: var(--spacing-1); }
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
