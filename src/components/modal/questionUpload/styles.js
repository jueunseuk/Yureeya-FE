import { fieldControl } from "@/common/basic/FormControls";
import { buttonDensity } from "@/common/basic/FormControls";
import styled from "styled-components";
import Modal, { ModalPanel } from "@/common/basic/Modal";

export const Wrapper = Modal;

export const Content = styled(ModalPanel)`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    gap: 20px;
`;

export const HorizontalWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: ${({$jc}) => $jc || "flex-start"};
    align-items: ${({$ai}) => $ai || "flex-start"};
    gap: ${({$gap}) => $gap};
`;

export const VerticalWrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: ${({$jc}) => $jc || "flex-start"};
    align-items: ${({$ai}) => $ai || "flex-start"};
    gap: ${({$gap}) => $gap};
`;

export const Icon = styled.img`
    width: ${({$width}) => $width || "13px"};
    height: ${({$height}) => $height || "13px"};
    cursor: pointer;
`;

export const Text = styled.span`
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
`;

export const InputText = styled.input.attrs({
    type: "text"
})`
    ${fieldControl}
    width: min(100%, 440px);
    padding: 10px;
    background-color: white;
    border-radius: 8px;
`;

export const InputNumber = styled.input.attrs({
    type: "number"
})`
    ${fieldControl}
    min: 1;
    max: 100;
    width: min(100%, 440px);
    padding: 10px;
    background-color: white;
    border-radius: 8px;
`;

export const InputTextArea = styled.textarea`
    ${fieldControl}
    width: min(100%, 440px);
    padding: 10px;
    border-radius: var(--radius-md);
    resize: vertical;
`;

export const SubmitButton = styled.button`
    ${buttonDensity}
    align-self: center;
    width: min(100%, 330px);
    background-color: ${({ disabled }) => (disabled ? "var(--color-surface-secondary)" : "var(--color-primary)")};
    border: none;
    border-radius: var(--radius-xl);
    font-weight: 700;
    font-size: 16px;
    color: var(--color-on-primary);
    margin-top: 20px;
    cursor: ${({ disabled }) => (disabled ? "" : "pointer")};
`;

export const TooltipWrapper = styled.div`
    position: relative;
    display: inline-block;

    &:hover span {
        visibility: visible;
        opacity: 1;
    }
`;

export const TooltipText = styled.span`
    position: absolute;
    bottom: 150%;
    transform: translateX(-50%);
    background-color: var(--color-surface);
    color: white;
    padding: 15px;
    border: 1px solid #9C9589;
    border-radius: var(--radius-md);
    white-space: nowrap;
    z-index: 1;

    opacity: 0;
    visibility: hidden;
    transition: opacity 0.3s ease;
`;

export const Button = styled.button`
    ${buttonDensity}
    align-self: center;
    background-color: ${({$bg}) => $bg};
    border: none;
    border-radius: var(--radius-xl);
    font-weight: 700;
    font-size: 16px;
    color: white;
    cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
`;
