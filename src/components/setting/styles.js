import styled from "styled-components";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 20px;
`;

export const SettingWrapper = styled.div`
    width: 100%;
    border: 1px solid var(--color-border);
    padding: clamp(var(--spacing-3), 2vw, var(--spacing-5));
    min-inline-size: 0;
    border-radius: var(--radius-md);
    background: var(--color-surface);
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

export const Icon = styled.img`
    width: ${({$width}) => $width};
    height: ${({$height}) => $height};
`;
