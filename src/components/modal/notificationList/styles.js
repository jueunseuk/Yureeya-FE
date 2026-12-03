import styled from "styled-components";

export const Wrapper = styled.div`
    position: absolute;
    top: var(--layout-header-height);
    right: var(--layout-gutter);
    background-color: var(--color-surface);
    display: flex;
    justify-content: flex-start;
    align-items: center;
    width: min(320px, calc(100% - 2 * var(--layout-gutter)));
    max-height: min(500px, 72dvh);
    overflow-y: auto;
    padding: 8px 12px;
    z-index: var(--z-index-dropdown);
    box-shadow: var(--shadow-lg);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    display: flex;
    flex-direction: column;
    align-items: flex-start;


    &::-webkit-scrollbar {
        width: 8px;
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

export const NotificationItem = styled.button`
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
    gap: 3px;
    border: 0;
    background-color: transparent;
    text-align: start;
    padding: 5px 3px;
    transition: background-color var(--transition-fast);
    border-radius: var(--radius-sm);
    cursor: pointer;

    &:hover {
        background-color: var(--color-surface-hover);
    }
`;
export const Close = styled.button`
    min-inline-size: var(--control-target);
    min-block-size: var(--control-target);
    border: 0;
    background: transparent;
    color: var(--color-text-primary);
    font-size: 1.5rem;
    cursor: pointer;
`;
