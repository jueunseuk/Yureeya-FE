import styled from "styled-components";

export const Trigger = styled.button`
    position: fixed;
    inset-inline-end: max(var(--layout-gutter), env(safe-area-inset-right));
    inset-block-end: max(var(--spacing-4), env(safe-area-inset-bottom));
    z-index: var(--z-index-sticky);
    display: grid;
    place-items: center;
    inline-size: 56px;
    block-size: 56px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-full);
    background: var(--color-surface);
    box-shadow: var(--shadow-md);
    cursor: pointer;
    transition: transform var(--transition-fast);

    &:hover { transform: translateY(-2px); }
`;
