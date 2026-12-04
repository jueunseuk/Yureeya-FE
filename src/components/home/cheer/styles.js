import styled, { css, keyframes } from "styled-components";
import { Button, IconButton } from "@/common/basic/FormControls";
import { sectionHeading } from "../sectionStyles";

export const Wrapper = styled.section`
    min-inline-size: 0;
`;

export const TitleArea = styled.header`
    ${sectionHeading}
    position: relative;
`;

export const Content = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: var(--spacing-2);
    padding: var(--spacing-3);
    background: var(--color-surface-secondary);
`;

export const Count = styled.div`
    display: grid;
    min-inline-size: 0;
    color: var(--color-text-secondary);
    font: var(--font-caption);
`;

const countPulse = keyframes`
    50% { transform: scale(1.06); }
`;

export const CountText = styled.strong`
    color: var(--color-text-primary);
    font: var(--font-heading-2);
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
    transform-origin: left center;

    ${({ $animate }) => $animate && css`
        @media (prefers-reduced-motion: no-preference) {
            animation: ${countPulse} var(--duration-slower) var(--ease-standard);
        }
    `}
`;

export const CheerButton = styled(Button).attrs({ $variant: "primary" })``;

export const InfoButton = styled(IconButton).attrs({ $size: "small" })``;

export const TooltipWrapper = styled.div`
    &:hover [role="tooltip"], &:focus-within [role="tooltip"] { visibility: visible; }
`;

export const TooltipText = styled.div`
    position: absolute;
    inset-block-start: 100%;
    inset-inline-end: 0;
    inline-size: min(100%, 16rem);
    visibility: hidden;
    padding: var(--spacing-2) var(--spacing-3);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    background: var(--color-surface);
    color: var(--color-text-primary);
    font: var(--font-content-2);
    z-index: var(--z-index-tooltip);
`;
