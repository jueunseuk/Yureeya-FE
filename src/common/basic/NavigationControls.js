import styled from "styled-components";
import { Button } from "./FormControls";

export const Pagination = styled.nav`
    display: flex;
    max-inline-size: 100%;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: var(--spacing-1);
    margin-block-start: var(--spacing-4);
`;

export const PageButton = styled(Button).attrs(({ $size, $variant }) => ({ $size: $size ?? "small", $variant: $variant ?? "ghost" }))`
    min-inline-size: 2rem;
    font-variant-numeric: tabular-nums;

    &[aria-current="page"] {
        background: var(--color-primary);
        color: var(--color-on-primary);
        font-weight: 700;
    }

    @media (pointer: coarse) { min-inline-size: var(--control-target); }
`;

export const TabList = styled.div`
    display: flex;
    max-inline-size: 100%;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-1);
    border-block-end: 1px solid var(--color-divider);
`;

export const Tab = styled(Button).attrs({ $variant: "ghost" })`
    border-radius: 0;
    border-block-end: 2px solid transparent;

    &[aria-selected="true"], &[aria-pressed="true"] {
        border-block-end-color: var(--color-primary);
        color: var(--color-primary);
        font-weight: 700;
    }
`;
