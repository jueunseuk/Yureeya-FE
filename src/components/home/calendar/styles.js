import styled from "styled-components";
import { Button } from "@/common/basic/FormControls";
import { sectionHeading } from "../sectionStyles";

export const Wrapper = styled.section`
    min-inline-size: 0;
`;

export const TitleArea = styled.header`
    ${sectionHeading}
`;

export const More = styled(Button).attrs({ $variant: "ghost", $size: "small" })``;

export const Period = styled.div.attrs({ role: "group" })`
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-1);
    padding-block: var(--spacing-1);
`;

export const PeriodButton = styled(More)`
    &[aria-pressed="true"] {
        background: var(--color-primary-subtle);
        color: var(--color-primary);
        font-weight: 700;
    }
`;

export const ScheduleList = styled.ul`
    list-style: none;
`;

export const ScheduleAction = styled.button.attrs({ type: "button" })`
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr);
    align-items: center;
    gap: var(--spacing-2);
    inline-size: 100%;
    min-block-size: var(--control-target);
    padding: var(--spacing-2);
    border: 0;
    border-block-end: 1px solid var(--color-divider);
    background: transparent;
    color: inherit;
    text-align: start;
    cursor: pointer;

    &:hover { background: var(--color-surface-hover); }
`;

export const ScheduleDate = styled.span`
    display: grid;
    color: var(--color-text-secondary);
    font: var(--font-caption);
    font-variant-numeric: tabular-nums;

    span { color: var(--color-link); }
    [data-today="true"] { font-weight: 700; }
`;

export const ScheduleTitle = styled.span`
    border-inline-start: 2px solid ${({ $accent }) => $accent || "var(--color-divider)"};
    padding-inline-start: var(--spacing-2);
    color: var(--color-text-primary);
    font: var(--font-content-2);
    overflow-wrap: anywhere;
`;
