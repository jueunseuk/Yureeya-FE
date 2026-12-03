import { contentSurface } from "@/common/basic/contentStyles";
import { buttonDensity } from "@/common/basic/FormControls";
import styled from "styled-components";

export const Wrapper = styled.div`
    ${contentSurface}
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 60px;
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

export const Text = styled.span`
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
`;

export const QuoteWrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    padding: 15px 20px;
    background-color: var(--color-secondary-subtle);
    gap: 5px;
    border-left: 3px solid var(--color-primary);
`;

export const Icon = styled.img.attrs((props) => {
    src: props.src
})`
    width: ${({$width}) => $width || "25px"};
`;

export const ItemBox = styled.div`
    width: 180px;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    padding: 25px 35px;
    border-radius: var(--radius-lg);
    gap: 15px;

    &:hover {
        background-color: var(--color-surface-hover);
    }
`;

export const ColumnContour = styled.div`
    width: 1px;
    height: 75%;
    background-color: var(--color-surface-secondary);
`;

export const Button = styled.button`
    ${buttonDensity}
    width: 280px;
    align-self: center;
    border: none;
    border-radius: var(--radius-lg);
    font-weight: 700;
    font-size: 16px;
    outline: none;
    transition: background-color var(--transition-fast), color var(--transition-fast);
    background: ${({ disabled }) => (disabled ? "var(--color-surface-secondary)" : "var(--color-primary)")};
    color: ${({ disabled }) => (disabled ? "var(--color-text-muted)" : "white")};
    opacity: ${({ disabled }) => (disabled ? 0.5 : 1)};
    cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};

    &:hover {
        background: ${({ disabled }) =>
        disabled ? "#EEE" : "#d3c97fff"};
    }
`;

export const LogWrapper = styled.div`
    width: 100%;
    overflow: auto;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
`;

export const LogItem = styled.div`
    width: 100%;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    padding: 8px 0px;
    border-radius: var(--radius-sm);
    border-bottom: 1px solid var(--color-border);

    &:hover {
        background-color: var(--color-surface-hover);
    }
`;

export const TextIcon = styled.div`
    border-radius: var(--radius-xl);
    background-color: ${({$bg}) => $bg};
    color: ${({$color}) => $color};
    padding: 1px 5px;
    margin: 0 15px;
    font-size: 12px;
    font-weight: 700;
    border-radius: var(--radius-sm);
`;
