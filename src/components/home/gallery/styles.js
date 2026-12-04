import styled from "styled-components";
import { sectionHeading, sectionAction } from "../sectionStyles";
import { media } from "@/styles/breakpoint";

export const Wrapper = styled.section`
    min-inline-size: 0;
`;

export const TitleArea = styled.header`
    ${sectionHeading}
    flex-wrap: wrap;
`;

export const ContentArea = styled.div`
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-auto-flow: dense;
    gap: var(--spacing-1);
    padding-block-start: var(--spacing-2);

    &[data-mosaic="true"] > :first-child {
        grid-column: span 2;
        grid-row: span 2;
    }

    ${media.tablet} {
        grid-template-columns: repeat(6, minmax(0, 1fr));
        gap: var(--spacing-2);
    }
`;

export const GalleryItem = styled.button`
    display: block;
    position: relative;
    min-inline-size: 0;
    aspect-ratio: 1;
    overflow: hidden;
    border: 0;
    background: var(--color-surface-secondary);
    cursor: pointer;

    img {
        position: absolute;
        inset: 0;
        inline-size: 100%;
        block-size: 100%;
        object-fit: cover;
        transition: transform var(--transition-normal);
    }

    &:hover img { transform: scale(1.04); }
    &:focus-visible { outline-offset: 3px; }
`;

export const Action = styled.button`
    ${sectionAction}
    font: var(--font-label);
`;
