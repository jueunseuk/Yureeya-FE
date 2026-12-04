import { contentSurface } from "@/common/basic/contentStyles";
import { buttonDensity } from "@/common/basic/FormControls";
import styled from "styled-components";

export const Wrapper = styled.div`
    ${contentSurface}
    display: flex;
    flex-direction: column;
    align-items: center;
`;

export const HorizontalWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: ${({$justify}) => $justify || "flex-start"};
    align-items: ${({$align}) => $align || "center"};
    gap: ${({$gap}) => $gap};
`;

export const VerticalWrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: ${({$justify}) => $justify || "center"};
    align-items: ${({$align}) => $align || "flex-start"};
    gap: ${({$gap}) => $gap};
    width: 100%;
`;

export const Text = styled.div`
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
    text-align: center;
`;

export const Profile = styled.img`
    width: 35px;
    height: 35px;
    border-radius: 35px;
    cursor: pointer;
    object-fit: cover;
`;

export const Icon = styled.img`
    width: ${({$width}) => $width};
    height: ${({$height}) => $height};
`;

export const Contour = styled.hr`
    width: 100%;
    border: 0;
    background-color: var(--color-surface-secondary);
    height: 1px;
    margin-top: 20px;
`;

export const Content = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-block: var(--spacing-4);
    inline-size: 100%;
    gap: var(--spacing-4);
`;

export const DescriptionArea = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    inline-size: min(100%, var(--layout-reading-max-width));
    padding: var(--spacing-3);
    overflow-wrap: anywhere;
    background-color: var(--color-secondary-subtle);
    gap: var(--spacing-3);
`;

export const ImageArea = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    width: 100%;
`;

export const ImageItem = styled.img`
    width: 100%;
    object-fit: cover;
`;

export const NaviagateButton = styled.button`
    ${buttonDensity}
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background-color: var(--color-surface-secondary);
    border: none;
    border-radius: 20px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
`;
