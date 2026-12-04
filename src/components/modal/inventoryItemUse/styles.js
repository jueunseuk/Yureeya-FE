import { Button as SharedButton } from "@/common/basic/FormControls";
import styled from "styled-components";
import Modal, { ModalActions, ModalPanel } from "@/common/basic/Modal";

export const Wrapper = Modal;

export const Content = styled(ModalPanel)`
    display: grid;
    inline-size: min(100%, 24rem);
    gap: var(--spacing-3);
    overflow-wrap: anywhere;
`;

export const HorizontalWrapper = ModalActions;

export const Text = styled.span`
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
    text-align: center;
`;

export const Button = SharedButton;
