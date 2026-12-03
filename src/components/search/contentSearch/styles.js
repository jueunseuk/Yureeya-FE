import styled from "styled-components";

export const PostItem = styled.div`
    display: flex;
    justify-content: flex-start;
    align-items: center;
    padding: 10px;
    width: 100%;
    border-radius: var(--radius-sm);
    gap: 10px;
    cursor: pointer;

    &:hover {
        background-color: var(--color-surface-secondary);
    }

    mark {
        font-weight: 700;
        padding: 0 1px;
        border-radius: 3px;
    }
`;
