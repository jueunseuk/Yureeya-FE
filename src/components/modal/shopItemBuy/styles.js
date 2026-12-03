import { buttonDensity } from "@/common/basic/FormControls";
import styled from "styled-components";
import Modal, { ModalPanel } from "@/common/basic/Modal";

export const Wrapper = Modal;

export const Content = styled(ModalPanel)`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 35px;
`;

export const HorizontalWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    width: 100%;
    gap: 50px;
`;

export const Text = styled.span`
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
    text-align: center;
`;

export const Button = styled.button`
    ${buttonDensity}
    font-size: 15px;
    font-weight: 600;
    background-color: ${({$bg}) => $bg};
    border: none;
    border-radius: var(--radius-md);
    cursor : pointer;
`;
