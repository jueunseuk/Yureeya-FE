import { buttonDensity } from "@/common/basic/FormControls";
import styled from "styled-components";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    margin-top: 20px;
    width: 100%;
`;

export const Button = styled.button`
    ${buttonDensity}
    width: 80px;
    border: none;
    border-radius: var(--radius-xs);
    font-size: 13px;
    font-weight: 500;
    color: var(--color-danger-fg);
    transition: background-color var(--transition-fast), color var(--transition-fast);
    cursor: pointer;
    background-color: var(--color-surface-secondary);

    &:hover {
        background-color: #e4e4e4ff;
    }
`;
