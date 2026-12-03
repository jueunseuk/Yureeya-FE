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

export const Icon = styled.img`
    width: ${({$width}) => $width || "13px"};
    height: ${({$height}) => $height || "13px"};
    cursor: pointer;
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

export const InputDate = styled.input.attrs({
    type: "datetime-local",
    step: "300"
})`
    ${fieldControl}
    width: 200px;
    padding: 10px;
    background-color: white;
    border-radius: 8px;
    cursor: pointer;
`;

export const Select = styled.select`
    ${fieldControl}
    padding: 10px;
    font-weight: 500;
    width: 100px;
    border-radius: var(--radius-md);
`;

export const Option = styled.option`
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

export const FileArea = styled.div`
    display: flex;
    flex-wrap: wrap;
    width: 100%;
    gap: 10px;
`;

export const FileUploadButton = styled.div`
    width: 80px;
    height: 80px;
    background-image: url(${props => props.$imageUrl});
    background-size: cover;
    cursor: pointer;
`;

export const FileItem = styled.img`
    width: 80px;
    height: 80px;
    border-radius: var(--radius-md);
    cursor: pointer;
    object-fit: cover;
`;

export const FileInput = styled.input`
    display: none;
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

    &:hover {
        background-color: ${({$hbg}) => $hbg};
    }
`;

export const Index = styled.div`
    display: flex;
    width: 35px;
    height: 35px;
    background-color: var(--color-surface);
    border-radius: var(--radius-md);
    justify-content: center;
    align-items: center;
`;

export const OptionItem = styled.div`
    display: flex;
    width: 100%;
    gap: 5px;
    transition: background-color var(--transition-fast), color var(--transition-fast);

    &:hover {
        scale: 1.03;
    }
`;
