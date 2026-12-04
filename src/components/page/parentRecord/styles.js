import styled from "styled-components";
import { Button } from "@/common/basic/FormControls";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    gap: var(--spacing-3);
    inline-size: 100%;
    min-inline-size: 0;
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
`;

export const Text = styled.div`
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
`;

export const DataText = styled.div`
    font-size: 17px;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    text-align: end;
`;

export const Icon = styled.img.attrs((props) => {
    src: props.src
    alt: "Icon"
})`
    width: ${({$width}) => $width || "18px"};
`;

export const ItemList = styled.div`
    display: grid;
    gap: var(--spacing-1);
    inline-size: 100%;
`;

export const ItemBox = styled(Button).attrs({ $variant: "ghost" })`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    justify-content: stretch;
    gap: var(--spacing-2);
    min-block-size: var(--control-target);
    inline-size: 100%;
    border-block-end-color: var(--color-divider);
    color: var(--color-text-primary);
    text-align: start;
`;
