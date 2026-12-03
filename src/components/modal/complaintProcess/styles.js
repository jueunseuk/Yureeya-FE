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

export const Image = styled.img`
    width: 100%;
    height: 300px;
    object-fit: contain;
    align-self: center;
`;

export const Icon = styled.img`
    width: 100%;
`;

export const Text = styled.span`
    font-size: ${({$size}) => $size || "15px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
`;

export const LinkText = styled.a`
    font-size: 14px
    font-weight: 400;
`;

export const InputReason = styled.input.attrs({
    type: "text",
    placeholder: "처리 사유는 명확하고 간결하게 작성해주세요."
})`
    ${fieldControl}
    width: min(100%, 440px);
    padding: 10px;
    background-color: white;
    border-radius: 8px;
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

export const Loading = styled.div`
    background-color: var(--color-secondary-subtle);
    border-radius: var(--radius-lg);
    width: min(100%, 500px);
    height: 200px;
    display: flex;
    justify-content: center;
    align-items: center;
`;
