import styled from "styled-components";
import { sectionHeading, sectionAction } from "../sectionStyles";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
`;

export const TitleArea = styled.div`
    ${sectionHeading}
    flex-wrap: wrap;
`;

export const Text = styled.div`
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
`;

export const ContentArea = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 110px), 1fr));
    gap: var(--spacing-2);
    width: 100%;
    padding: 10px 0;
`;

export const GalleryItem = styled.img`
    width: 100%;
    aspect-ratio: 1;
    cursor: pointer;
    object-fit: cover;
`;
export const Action = styled.button`
    ${sectionAction}
    font: var(--font-label);
    &[aria-pressed="true"] { font-weight: 700; text-decoration: underline; }
`;
