import { fieldControl } from "@/common/basic/FormControls";
import { buttonDensity } from "@/common/basic/FormControls";
import styled from "styled-components";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
`;

export const HorizontalWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: center;
    width: 100%;
    gap: 10px;
`;

export const VerticalWrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
`;

export const Text = styled.div`
    font-size: ${({$size}) => $size};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color}
`;

export const Input = styled.input`
    ${fieldControl}
    width: ${({$width}) => $width};
    height: ${({$height}) => $height};
    padding: 8px 12px;
    font-weight: 500;
`;

export const Select = styled.select`
    ${fieldControl}
    padding: 4px;
    width: 180px;
`;

export const OptionGroup = styled.optgroup`
    font-size: 14px;
    font-weight: 700;
`;
    
export const Option = styled.option`
`;

export const Icon = styled.img`
    width: 16px;
    height: 16px;
    margin-top: 65px;
`;

export const SubmitButton = styled.button`
    ${buttonDensity}
    align-self: center;
    width: 80px;
    background-color: ${({ disabled }) => (disabled ? "var(--color-surface-secondary)" : "var(--color-primary)")};
    border: none;
    font-weight: 700;
    font-size: 16px;
    color: var(--color-on-primary);
    margin-top: 20px;
    cursor: ${({ disabled }) => (disabled ? "" : "pointer")};
`;
