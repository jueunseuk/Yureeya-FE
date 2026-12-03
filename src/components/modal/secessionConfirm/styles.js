import { buttonDensity } from "@/common/basic/FormControls";
import styled from "styled-components";
import Modal, { ModalPanel } from "@/common/basic/Modal";

export const Wrapper = Modal;

export const Content = styled(ModalPanel)`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 15px;
`;

export const Button = styled.button`
    ${buttonDensity}
    font-size: 15px;
    background-color: ${({$bg}) => $bg};
    border: none;
    border-radius: var(--radius-md);
    cursor : ${({disabled}) => disabled ? "not-allowed" : "pointer"};
`;
