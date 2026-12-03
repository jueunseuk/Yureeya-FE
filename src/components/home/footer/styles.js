import styled from "styled-components";
import { media } from "@/styles/breakpoint";

export const Wrapper = styled.footer`
    border-block-start: 1px solid var(--color-border);
    background: var(--color-surface);
`;

export const Inner = styled.div`
    max-inline-size: var(--layout-content-max-width);
    margin-inline: auto;
    padding: var(--spacing-4) var(--layout-gutter);
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--spacing-3) var(--spacing-4);
    color: var(--color-text-secondary);
    font: var(--font-caption);
    overflow-wrap: anywhere;

    ${media.desktop} {
        grid-template-columns: repeat(3, minmax(0, 1fr)) minmax(0, 1.5fr) minmax(0, 0.7fr);
    }
`;

export const Group = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0;
`;

export const Title = styled.h2`
    margin-block-end: var(--spacing-1);
    color: var(--color-text-primary);
    font: var(--font-title-2);
`;

export const Text = styled.button`
    min-block-size: 30px;
    border: 0;
    background: transparent;
    text-align: start;
    font: inherit;
    color: var(--color-link);
    cursor: pointer;

    &:hover { text-decoration: underline; }
`;

export const LinkText = styled.a`
    display: inline-flex;
    min-block-size: 30px;
    align-items: center;
    color: var(--color-link);
`;

export const Brand = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    align-self: start;
    gap: var(--spacing-2);
    color: var(--color-text-primary);
    font: var(--font-title-1);

    img { inline-size: 24px; }
`;
