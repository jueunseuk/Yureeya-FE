import styled from "styled-components";
import { sectionHeading, sectionAction } from "../sectionStyles";

export const Wrapper = styled.section`
    min-inline-size: 0;
`;

export const TitleArea = styled.header`
    ${sectionHeading}
`;

export const Action = styled.button`
    ${sectionAction}
    font: var(--font-label);
`;

export const Items = styled.ul`
    list-style: none;
`;

export const Loading = styled.div`
    display: grid;
    gap: var(--spacing-3);
    padding: var(--spacing-4);
`;

export const Item = styled.li`
    display: grid;
    gap: var(--spacing-1);
    padding: var(--spacing-3) var(--spacing-2);
    border-block-end: 1px solid var(--color-divider);
    transition: background-color var(--transition-fast);

    &:first-child {
        background: var(--color-surface);
        padding: var(--spacing-4);
        padding-inline-start: var(--spacing-3);
        border-inline-start: 2px solid var(--color-primary);
    }

    &:hover, &:focus-within { background: var(--color-surface-hover); }
`;

export const PostTitle = styled.button`
    border: 0;
    padding: var(--spacing-1) 0;
    justify-self: start;
    background: transparent;
    color: var(--color-text-primary);
    font: var(--font-title-2);
    text-align: start;
    cursor: pointer;
    overflow-wrap: anywhere;

    li:first-child & { font: var(--font-heading-3); }
    &:hover { text-decoration: underline; text-underline-offset: 0.18em; }
`;

export const Comment = styled.span`
    margin-inline-start: var(--spacing-2);
    color: var(--color-primary);
    font: var(--font-label);
`;

export const Metadata = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: var(--spacing-1) var(--spacing-2);
    color: var(--color-text-secondary);
    font: var(--font-caption);
    font-variant-numeric: tabular-nums;

    button {
        border: 0;
        background: transparent;
        color: var(--color-link);
        font: inherit;
        cursor: pointer;
        overflow-wrap: anywhere;
    }

    button:hover { text-decoration: underline; }
`;
