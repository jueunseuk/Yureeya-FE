import styled from "styled-components";
import Modal, { ModalPanel } from "@/common/basic/Modal";

export const Wrapper = Modal;

export const Content = styled(ModalPanel)`
    inline-size: fit-content;
    max-inline-size: 100%;
    display: flex;
    justify-content: flex-start;
    align-items: flex-start;
    flex-direction: column;
    gap: 10px;
`;

export const Image = styled.img`
    max-width: 85vw;
    max-height: min(75dvh, 85vh);
    object-fit: contain;
`;

export const Icon = styled.img`
    align-self: center;
    width: 28px;
    cursor: pointer;
    transition: transform 0.2s ease;
    
    &:hover {
        transform: scale(1.1);
    };
`;
