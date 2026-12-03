import styled from "styled-components";
import Modal, { ModalPanel } from "@/common/basic/Modal";

export const Wrapper = Modal;

export const HorizontalWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    width: 100%;
    gap: ${({$gap}) => $gap};
    align-items: ${({$ai}) => $ai || "center"};
    justify-content: ${({$jc}) => $jc || "center"};
`;

export const VerticalWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 15px;
    align-items: ${({$ai}) => $ai};
    justify-content: ${({$jc}) => $jc};
    width: min(100%, 500px);
`;

export const Content = styled(ModalPanel)`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 30px;
`;

export const Image = styled.img`
    width: min(100%, 500px);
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

export const Text = styled.span`
    font-size: 15px;
    font-weight: ${({$weight}) => $weight || "600"};
    color: white;
`;

export const Link = styled.a`
    font-size: 15px;
    font-weight: 300;
    color: white;
    width: 80%;
    overflow-x: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

export const NoImage = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    color: var(--color-text-secondary);
    background-color: var(--color-surface-secondary);
    width: min(100%, 300px);
    aspect-ratio: 1;
    font-size: 18px;
`;
