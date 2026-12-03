import styled from "styled-components";
import { media } from "@/styles/breakpoint";

export const Widgets = styled.div`
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-5);

    > * {
        min-inline-size: 0;
        background-color: var(--color-surface);
        padding: var(--spacing-3);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
    }

    ${media.tablet} {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
`;
