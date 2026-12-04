import { useState } from "react";
import styled from "styled-components";

export const MediaGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, var(--media-item-min, 8rem)), 1fr));
    gap: var(--spacing-4) var(--spacing-3);
    align-items: start;
    inline-size: 100%;
    min-inline-size: 0;
`;

const Preview = styled.span`
    display: grid;
    place-items: center;
    inline-size: 100%;
    aspect-ratio: 1;
    border-radius: var(--radius-sm);
    overflow: hidden;
    background: var(--color-surface-secondary);
    color: var(--color-text-secondary);
    font: var(--font-caption);
    text-align: center;

    img {
        display: block;
        inline-size: 100%;
        block-size: 100%;
        object-fit: ${({ $fit }) => $fit || "cover"};
    }
`;

// eslint-disable-next-line react/prop-types -- The preview accepts native image options from JavaScript callers.
export const MediaPreview = ({ src, fit, alt = "", loading = "lazy" }) => {
    const [failed, setFailed] = useState(null);

    return (
        <Preview $fit={fit}>
            {src && failed !== src
                ? <img src={src} alt={alt} loading={loading} onError={() => setFailed(src)} />
                : <span>{src ? "이미지를 불러올 수 없어요" : "이미지 없음"}</span>}
        </Preview>
    );
};

export const PhotoTile = styled.button.attrs({ type: "button" })`
    display: grid;
    gap: var(--spacing-1);
    min-inline-size: 0;
    padding-block-end: var(--spacing-2);
    border: 0;
    border-block-end: 1px solid var(--color-divider);
    background: transparent;
    color: var(--color-text-primary);
    text-align: start;
    overflow-wrap: anywhere;
    cursor: pointer;

    &:hover strong, &:focus-visible strong { color: var(--color-link); text-decoration: underline; }

    strong { font: var(--font-title-2); }
    small { color: var(--color-text-secondary); font: var(--font-caption); }
`;

export const MerchandiseGrid = styled(MediaGrid)`
    --media-item-min: 8.5rem;
    gap: var(--spacing-3);
    align-items: stretch;
`;

export const MerchandiseCard = styled.button.attrs({ type: "button" })`
    display: grid;
    align-content: start;
    gap: var(--spacing-2);
    min-inline-size: 0;
    padding: var(--spacing-2);
    border: 1px solid var(--color-divider);
    border-radius: var(--radius-sm);
    background: var(--color-surface);
    color: var(--color-text-primary);
    text-align: start;
    overflow-wrap: anywhere;
    cursor: pointer;
    transition: background-color var(--transition-fast);

    &:hover, &:focus-visible { background: var(--color-surface-hover); }
`;
