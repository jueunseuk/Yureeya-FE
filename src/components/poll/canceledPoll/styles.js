import styled from "styled-components";

export const PollItem = styled.div`
    display: flex;
    flex-direction: column;
    width: min(100%, 400px);
    border: 1px solid var(--color-border);
    cursor: pointer;
    box-shadow: 0 0 4px rgba(0, 0, 0, 0.1);
    padding : 10px 8px;
    gap: 15px;
    transition: background-color var(--transition-fast), color var(--transition-fast);

    &:hover {
        box-shadow: 0 0 16px rgba(0, 0, 0, 0.1);
        scale: 1.03;
    }
`;
