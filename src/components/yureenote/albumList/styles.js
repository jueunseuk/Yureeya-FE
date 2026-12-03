import styled from "styled-components";
import { Button } from "@/common/basic/FormControls";
import { media } from "@/styles/breakpoint";

export const Wrapper = styled.section`
    min-inline-size: 0;
    display: grid;
    gap: var(--spacing-6);
`;

export const Header = styled.header`
    display: grid;
    align-items: end;
    gap: var(--spacing-4);
    padding-block-end: var(--spacing-5);
    border-block-end: 1px solid var(--color-divider);

    p { color: var(--color-text-secondary); }
    h1 { margin-block: var(--spacing-1); }

    ${media.tablet} {
        grid-template-columns: minmax(0, 1fr) minmax(0, 240px);
    }
`;

export const ArchiveName = styled.p`
    &.typo-label { color: var(--color-primary); }
`;

export const SearchLabel = styled.label`
    display: grid;
    gap: var(--spacing-2);
    color: var(--color-text-secondary);
    font: var(--font-label);
`;

export const FilterArea = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-2);
`;

export const FilterButton = styled(Button)`
    &[aria-pressed="true"] {
        border-color: var(--color-primary);
        background: var(--color-primary-subtle);
        color: var(--color-primary);
        font-weight: 700;
    }
`;

export const AlbumGrid = styled.ul`
    list-style: none;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--spacing-6) var(--spacing-3);

    ${media.tablet} {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: var(--spacing-8) var(--spacing-5);
    }
`;

export const AlbumCard = styled.button`
    display: block;
    inline-size: 100%;
    border: 0;
    border-block-end: 1px solid var(--color-divider);
    background: transparent;
    text-align: start;
    color: var(--color-text-primary);
    cursor: pointer;

    &:hover [data-album-title] { color: var(--color-primary); text-decoration: underline; }
`;

export const Cover = styled.img`
    display: block;
    inline-size: 100%;
    aspect-ratio: 1;
    block-size: auto;
    object-fit: contain;
    background: var(--color-surface-secondary);
    border-radius: var(--radius-md);
`;

export const ImagePlaceholder = styled.span`
    display: grid;
    place-items: center;
    aspect-ratio: 1;
    border-radius: var(--radius-md);
    background: var(--color-secondary-subtle);
    color: var(--color-secondary);
`;

export const AlbumContent = styled.span`
    display: grid;
    gap: var(--spacing-2);
    padding: var(--spacing-3) 0 var(--spacing-4);
    overflow-wrap: anywhere;
`;

export const Metadata = styled.span`
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: var(--spacing-1) var(--spacing-2);
    color: var(--color-text-secondary);

    > span:first-child {
        color: var(--color-secondary);
    }
`;

export const Description = styled.span`
    color: var(--color-text-secondary);
`;

export const Introduction = styled(Description)`
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    word-break: keep-all;
`;

export const State = styled.p`
    padding: var(--spacing-8) var(--spacing-4);
    text-align: center;
    border-block: 1px solid var(--color-divider);
    color: var(--color-text-secondary);
`;
