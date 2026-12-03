import styled from "styled-components";

export const Toast = styled.div.attrs({ role: "status" })`
    position: fixed;
    inset-inline-end: max(var(--spacing-3), env(safe-area-inset-right));
    inset-block-start: max(var(--spacing-3), env(safe-area-inset-top));
    z-index: var(--z-index-toast);
    max-inline-size: min(28rem, calc(100% - 2 * var(--spacing-3)));
    padding: var(--spacing-2) var(--spacing-3);
    border: 1px solid ${({ $tone }) => "var(--color-" + $tone + "-border, var(--color-border))"};
    border-radius: var(--radius-md);
    background: ${({ $tone }) => "var(--color-" + $tone + "-bg, var(--color-surface))"};
    color: ${({ $tone }) => "var(--color-" + $tone + "-fg, var(--color-text-primary))"};
    box-shadow: var(--shadow-md);
    font: var(--font-content-2);
    overflow-wrap: anywhere;
    pointer-events: none;
`;
