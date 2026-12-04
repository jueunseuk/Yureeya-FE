import styled from "styled-components";

export const GalleryItem = styled.div`
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    overflow-wrap: anywhere;
    align-items: center;
    padding: 10px;
    width: 100%;
    border-radius: var(--radius-sm);
    gap: 10px;
    cursor: pointer;

    &:hover {
        background-color: var(--color-surface-secondary);
    }

    mark {
        font-weight: 700;
        padding: 0 1px;
        border-radius: 3px;
    }
`;

export const Image = styled.img`
    inline-size: clamp(3rem, 15vw, 4.75rem);
    aspect-ratio: 1;
    object-fit: cover;
`;
