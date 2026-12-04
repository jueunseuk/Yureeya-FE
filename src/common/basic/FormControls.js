import styled, { css } from "styled-components";
import { media } from "@/styles/breakpoint";

const sizes = {
    small: { size: "var(--control-small)", inline: "var(--spacing-2)", block: "var(--spacing-1)" },
    medium: { size: "var(--control-medium)", inline: "var(--spacing-3)", block: "var(--spacing-1)" },
    large: { size: "var(--control-large)", inline: "var(--spacing-4)", block: "var(--spacing-2)" },
};

const control = css`
    min-block-size: var(--control-target);
    border-radius: var(--radius-sm);
    font: var(--font-label);
    padding: ${({ $size }) => (sizes[$size] ?? sizes.medium).block} ${({ $size }) => (sizes[$size] ?? sizes.medium).inline};
    transition: background-color var(--transition-fast), border-color var(--transition-fast), color var(--transition-fast);

    ${media.desktop} {
        min-block-size: ${({ $size }) => (sizes[$size] ?? sizes.medium).size};
    }

    &:disabled {
        cursor: default;
        color: var(--color-text-disabled);
        background: var(--color-surface-secondary);
    }
`;

const variants = {
    primary: ["transparent", "var(--color-primary)", "var(--color-on-primary)", "var(--color-primary-hover)", "var(--color-primary-active)"],
    outline: ["var(--color-border-strong)", "var(--color-surface)", "var(--color-text-primary)", "var(--color-surface-hover)", "var(--color-surface-active)"],
    ghost: ["transparent", "transparent", "var(--color-text-secondary)", "var(--color-surface-hover)", "var(--color-surface-active)"],
    danger: ["var(--color-danger-border)", "var(--color-danger-bg)", "var(--color-danger-fg)", "var(--color-danger-bg)", "var(--color-danger-bg)"],
};

export const buttonDensity = control;

export const actionControl = css`
    ${control}
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-1);
    cursor: pointer;
    text-align: center;
    text-decoration: none;

    ${({ $variant }) => {
        const [border, background, color, hover, active] = variants[$variant] ?? variants.outline;
        return css`
            border: 1px solid ${border};
            background: ${background};
            color: ${color};

            &:hover:not(:disabled) { background: ${hover}; }
            &:active:not(:disabled) { background: ${active}; }
        `;
    }}
`;

export const Button = styled.button.attrs(({ as, type }) => ({ type: as ? type : type ?? "button" }))`
    ${actionControl}

    &:disabled {
        cursor: default;
        color: var(--color-text-disabled);
        background: var(--color-surface-secondary);
    }
`;

export const IconButton = styled(Button).attrs(({ $variant }) => ({ $variant: $variant ?? "ghost" }))`
    inline-size: var(--control-target);
    flex: none;
    padding: 0;

    ${media.desktop} {
        inline-size: ${({ $size }) => (sizes[$size] ?? sizes.medium).size};
    }

    svg, img { inline-size: 18px; block-size: 18px; }
`;

export const fieldControl = css`
    ${control}
    min-inline-size: 0;
    max-inline-size: 100%;
    font-size: 1rem;
    border: 1px solid var(--color-border-strong);
    color: var(--color-text-primary);
    background: var(--color-surface);

    ${media.desktop} { font-size: 0.875rem; }

    &::placeholder { color: var(--color-text-muted); }
    &[aria-invalid="true"] { border-color: var(--color-danger-fg); }
    &[readonly], &:disabled { background: var(--color-surface-secondary); }
    &:hover:not(:disabled) { border-color: var(--color-primary); }
`;

export const TextField = styled.input`
    ${fieldControl}
    inline-size: 100%;
`;

export const TextArea = styled.textarea`
    ${fieldControl}
    inline-size: 100%;
    resize: vertical;
`;

export const SelectField = styled.select`
    ${fieldControl}
`;

export const FormRow = styled.div`
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    inline-size: 100%;
    align-items: center;
    gap: var(--spacing-2);

    ${media.tablet} { grid-template-columns: minmax(0, 1fr) auto; }
`;

export const Checkbox = styled.input.attrs({ type: "checkbox" })`
    inline-size: 1rem;
    block-size: 1rem;
    flex: none;
    accent-color: var(--color-primary);
`;
