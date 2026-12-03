import styled from "styled-components";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    width: 100%;
    height: 100%;
    border-radius: var(--radius-lg);
    overflow: auto;
    padding: 15px 0;

    &::-webkit-scrollbar {
        width: 7px;
    }

    &::-webkit-scrollbar-track {
        background: transparent;
    }

    &::-webkit-scrollbar-thumb {
        background-color: rgba(0, 0, 0, 0.2);
        border-radius: var(--radius-lg);
        border: 2px solid transparent;
    }

    &::-webkit-scrollbar-thumb:hover {
        background-color: rgba(0, 0, 0, 0.4);
    }
`;

export const UserItem = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid var(--color-border);
    width: 100%;
    padding: 10px 20px;
    gap: 10px;
    cursor: pointer;

    &:hover {
        background-color: var(--color-surface-secondary);
    }

    .hover {
        visibility: hidden;
    }

    &:hover .hover {
        visibility: visible;
    }    
`;

export const ChatPlusIcon = styled.img`
    width: 30px;
    padding: 7px;
    border-radius: var(--radius-sm);
    cursor: pointer;

    &:hover {
        background-color: var(--color-surface-secondary);
    }
`;
