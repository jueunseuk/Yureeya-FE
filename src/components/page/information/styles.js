import styled from "styled-components";
import { media } from "@/styles/breakpoint";

export const ProfileOverview = styled.div`
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-5);
    align-items: start;

    ${media.tablet} { grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); }
`;

export const Wrapper = styled.div`
    display: flex;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
`;

export const HorizontalWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: ${({$jc}) => $jc || "center"};
    align-items: ${({$ai}) => $ai || "center"};
    gap: ${({$gap}) => $gap};
    width: 100%;
`;

export const VerticalWrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: ${({$jc}) => $jc || "center"};
    align-items: ${({$ai}) => $ai || "center"};
    gap: ${({$gap}) => $gap};
    width: 100%;
`;

export const FieldWrapper = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    padding: var(--spacing-2) 0;
    border-block-end: 1px solid var(--color-divider);
`;

export const ColumnFieldWrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    width: 100%;
    padding: 8px 5px;
    
    &:hover {
        scale: 1.01;
    }
`;

export const Text = styled.div`
    min-inline-size: 0;
    overflow-wrap: anywhere;
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
`;

export const ProfileImage = styled.img.attrs({
    alt: ""
})`
    inline-size: 5rem;
    aspect-ratio: 1;
    border: 1px solid var(--color-border);
    border-radius: 150px;
    object-fit: cover;

    &:hover {
        cursor: pointer;
    }
`;

export const Icon = styled.img.attrs((props) => {
    src: props.src
    alt: "Icon"
})`
    width: ${({$width}) => $width || "12px"};
    height: ${({$height}) => $height || "12px"};

    &: hover {
        cursor: pointer;
    }
`;

export const DotLine = styled.div`
    flex: 1;
    min-inline-size: var(--spacing-2);
`;
