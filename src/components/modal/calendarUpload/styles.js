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
    justify-content: ${({$justify}) => $justify || "flex-start"};
    align-items: center;
    width: 100%;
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

export const InputArea = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 5px;
`;

export const InputTitle = styled.input.attrs({
    type: "text",
    placeholder: "제목은 간단하게 입력해주세요. (최소 5자, 최대 25자)"
})`
    ${fieldControl}
    width: min(100%, 440px);
    padding: 10px;
    background-color: white;
    border-radius: 8px;
`;

export const InputDesc = styled.textarea.attrs({
    placeholder: "설명은 되도록 자세히 작성해주세요! (최소 5자)"
})`
    ${fieldControl}
    width: min(100%, 440px);
    min-height: 75px;
    max-height: 200px;
    padding: 10px;
    background-color: white;
    border-radius: 8px;
    resize: vertical;
`;

export const InputLink = styled.input.attrs({
    placeholder: "생략 가능"
})`
    ${fieldControl}
    width: min(100%, 440px);
    padding: 10px;
    background-color: white;
    border-radius: 8px;
    resize: vertical;
`;

export const InputDate = styled.input.attrs({
    type: "date"
})`
    ${fieldControl}
    width: 130px;
    padding: 10px;
    background-color: white;
    border-radius: 8px;
`;

export const InputType = styled.select`
    ${fieldControl}
    padding: 4px;
    width: 180px;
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
