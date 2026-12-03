import { Table, TableCell, TableHeadCell, TableAction } from "@/common/basic/TableStyles";
import styled from "styled-components";
import { Button } from "@/common/basic/FormControls";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    width: 100%;
    padding-top: 20px;
    margin-bottom: 25px;
`;

export const MonthHeader = styled.div`
    display: flex;
    align-items: center;
    gap: var(--spacing-3);
`;

export const MonthLabel = styled.span`
    min-inline-size: 6ch;
    text-align: center;
    font: var(--font-heading-2);
    font-variant-numeric: tabular-nums;
`;

export const MonthButton = styled(Button).attrs({ type: "button", $variant: "ghost", $size: "small" })`
    min-inline-size: var(--control-target);
    min-block-size: var(--control-target);
    font: var(--font-heading-2);
`;

export const HorizontalWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    width: 100%;
    gap: ${({$gap}) => $gap};
    align-items: ${({$align}) => $align || "center"};
    justify-content: ${({$justify}) => $justify || "center"};
`;

export const VerticalWrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: ${({$gap}) => $gap || "10px"};
    align-items: ${({$align}) => $align};
    justify-content: ${({$justify}) => $justify};
`;

export const Text = styled.span`
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
`;

export const Legend = styled.div`
    display: flex;
    gap: 5px;
    align-items: center;
`;

export const CalendarTable = styled(Table)`
    table-layout: fixed;
`;

export const DayItem = styled(TableHeadCell)`
    text-align: center;
    color: ${({ $color }) => $color || "inherit"};
`;

export const DateItem = styled(TableCell)`
    vertical-align: top;
    background: ${({ $bg }) => $bg};
    block-size: 4.5rem;
    border-inline-end: 1px solid var(--color-divider);
    &:last-child { border-inline-end: 0; }
`;

export const DaySchedules = styled.div`
    display: grid;
    gap: var(--spacing-1);
`;

export const ScheduleWrapper = styled(TableAction)`
    display: flex;
    align-items: baseline;
    gap: var(--spacing-1);
    font: var(--font-caption);
`;

export const Circle = styled.div`
    width: 6px;
    min-width: 6px;
    height: 12px;
    border-radius: var(--radius-lg);
    background-color: ${({$bg}) => $bg};
`;
