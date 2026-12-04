import { stackedTable, Table as SharedTable, TableRow, TableCell } from "@/common/basic/TableStyles";
import styled from "styled-components";
import { sectionHeading, sectionAction, summaryRow } from "../sectionStyles";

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

export const Status = styled.span`
    display: inline-block;
    padding: var(--spacing-1) var(--spacing-2);
    border-radius: var(--radius-sm);
    background: var(--color-information-bg);
    color: var(--color-information-fg);
    font: var(--font-caption);
`;

export const EmptyArea = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100px;
`;
export const Action = styled.button`
    ${sectionAction}
    font: var(--font-label);
    &[aria-pressed="true"] { font-weight: 700; text-decoration: underline; }
`;
