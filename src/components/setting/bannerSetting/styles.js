import { buttonDensity } from "@/common/basic/FormControls";
import styled from "styled-components";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    margin-top: 20px;
    width: 100%;
`;

export const SettingWrapper = styled.div`
    width: 100%;
    border: 1px solid var(--color-border);
    padding: 20px;
`;

export const HorizontalWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: ${({$gap}) => $gap};
    justify-content: ${({$jc}) => $jc || "center"};
    align-items: ${({$ai}) => $ai || "center"};
`;

export const VerticalWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: ${({$gap}) => $gap};
    justify-content: ${({$jc}) => $jc || "flex-start"};
    align-items: ${({$ai}) => $ai || "flex-start"};
`;

export const Text = styled.div`
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
`;

export const Image = styled.img`
    width: min(100%, 216px);
    aspect-ratio: 216 / 100;
    object-fit: cover;
`;

export const NoneImage = styled.div`
    width: min(100%, 216px);
    aspect-ratio: 216 / 100;
    object-fit: cover;
    background-color: var(--color-surface-secondary);
`;

export const BannerItem = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    inline-size: 100%;
    min-inline-size: 0;
    border: 1px solid var(--color-border);

    &:hover {
        border-color: var(--color-primary);
    }
`;

export const Button = styled.button`
    ${buttonDensity}
    width: 80px;
    border: none;
    border-radius: 7px;
    font-weight: 700;
    font-size: 13px;
    transition: background-color var(--transition-fast), color var(--transition-fast);
    cursor: pointer;

    &:hover {
        background-color: ${({$bg}) => $bg};
        color: ${({$color}) => $color || "var(--color-text-primary)"};
    }
`;
