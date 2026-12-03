import { css } from "styled-components";

export const contentSurface = css`
    inline-size: 100%;
    min-inline-size: 0;
    padding: clamp(var(--spacing-3), 2.5vw, var(--spacing-5));
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background: var(--color-surface);
`;

export const documentSurface = css`
    ${contentSurface}
    max-inline-size: var(--layout-reading-max-width);
    margin-inline: auto;
    overflow-wrap: anywhere;
    color: var(--color-text-primary);
    line-height: 1.65;
`;
