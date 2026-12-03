import styled from "styled-components";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    width: 100%;
    border-top: 1px solid var(--color-border);
    padding: 15px 0;
`;

export const Title = styled.div`
    display: flex;
    justify-content: center;
    font-size: 16px;
    font-weight: 600;
`;

export const LoginButton = styled.button`
    width: min(100%, 200px);
    min-height: var(--control-target);
    background-color: var(--color-primary);
    color: var(--color-on-primary);
    font-size: 13px;
    border-radius: var(--radius-sm);
    border: none;
    cursor: pointer;
`;
