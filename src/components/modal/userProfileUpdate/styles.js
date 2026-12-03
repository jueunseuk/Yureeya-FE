import { fieldControl } from "@/common/basic/FormControls";
import { buttonDensity } from "@/common/basic/FormControls";
import styled from "styled-components";
import Modal, { ModalPanel } from "@/common/basic/Modal";

export const Wrapper = Modal;

export const Content = styled(ModalPanel)`
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    gap: 40px;
`;

export const HorizontalWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: ${({$jc}) => $jc || "flex-start"};
    align-items: ${({$ai}) => $ai || "center"};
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

export const Icon = styled.img`
    width: ${({$width}) => $width || "15px"};
    height: ${({$height}) => $height || "15px"};
    cursor: pointer;
    position: absolute;
    right: 25px;
`;

export const Text = styled.span`
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
`;

export const InputArea = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 5px;
`;

export const FileInput = styled.input`
    display: none;
`;

export const Input = styled.input.attrs({
    type: "text"
})`
    ${fieldControl}
    width: ${({$width}) => $width};
    padding: 10px;
    background-color: white;
    border-radius: 8px;
`;

export const TextArea = styled.textarea`
    ${fieldControl}
    width: 100%;
    min-height: 60px;
    max-height: 100px;
    padding: 10px;
    resize: vertical;

`;

export const Select = styled.select`
    ${fieldControl}
    width: 150px;
    padding: 10px;
    border-radius: var(--radius-md);
`;

export const InputImage = styled.img`
    width: 150px;
    height: 150px;
    border-radius: 150px;
    background-color: var(--color-surface);
    object-fit: cover;
    cursor: pointer;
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
    cursor: ${({ disabled }) => (disabled ? "" : "pointer")};
`;
