import { fieldControl } from "@/common/basic/FormControls";
import { buttonDensity } from "@/common/basic/FormControls";
import styled from "styled-components";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    gap: 30px;
    width: 100%;
    height: 100%;
    background: linear-gradient(180deg, #c6ecf8ff, white);
    border-radius: var(--radius-lg);
    overflow: auto;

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

export const Input = styled.input`
    ${fieldControl}
    width: ${({$width}) => $width};
    padding: 12px 8px;
    border-radius: var(--radius-sm);
`;

export const CancelIcon = styled.img`
    padding: 10px;
    border-radius: var(--radius-sm);
    cursor: pointer;

    &:hover {
        background-color: var(--color-primary-subtle);
    }
`;

export const Button = styled.button`
    ${buttonDensity}
    font-size: 15px;
    font-weight: 600;
    border: none;
    border-radius: var(--radius-md);
    background-color: var(--color-primary-subtle);
    cursor: ${({disabled}) => (disabled ? "not-allowed" : "pointer")};
    margin-bottom: 70px;
    transition: background-color var(--transition-fast), color var(--transition-fast);

    &:hover {
        scale: ${({disabled}) => disabled ? "" : "1.03"};
        box-shadow: ${({disabled}) => disabled ? "" : "0 0px 4px rgba(0, 0, 0, 0.1)"}
    }
`;
