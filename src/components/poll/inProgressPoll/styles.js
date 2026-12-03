import { buttonDensity } from "@/common/basic/FormControls";
import styled from "styled-components";

export const PollItem = styled.div`
    display: flex;
    flex-direction: column;
    width: min(400px, 100%);
    border: 1px solid var(--color-border);
    cursor: pointer;
    box-shadow: 0 0 4px rgba(0, 0, 0, 0.1);
    padding : 10px 8px;
    gap: 15px;
    transition: background-color var(--transition-fast);

    &:hover {
        box-shadow: 0 0 16px rgba(0, 0, 0, 0.1);
    }
`;

export const PollOptionItem = styled.div`
    display: flex;
    width: 100%;
    border: 1px solid var(--color-border);
    cursor: pointer;
    padding : 8px 5px;
    background-color: ${({$target}) => ($target ? "var(--color-secondary-subtle)" : "")};

    &:hover {
        background-color: ${({$join}) => ($join ? "" : "var(--color-border)")};
    }
`;

export const Button = styled.div`
    width: 100px;
    align-self: center;
    font-size: 15px;
    font-weight: 600;
    text-align: center;
    color: ${({disabled}) => disabled ? "var(--color-text-disabled)" : "var(--color-text-primary)"};
    background-color: ${({disabled}) => disabled ? "var(--color-surface-secondary)" : "var(--color-surface-secondary)"};
    padding: 7px 15px;
    border-radius: var(--radius-md);
    transition: background-color var(--transition-fast);
    cursor: ${({disabled}) => disabled ? "not-allowed" : "pointer"};

    &:hover {
        background-color: ${({disabled}) => disabled ? "var(--color-surface-secondary)" : "var(--color-surface-hover)"};
    }
`;

export const Option = styled.div`
    color: white;
    background-color: ${({$bg}) => $bg};
    text-align: center;
    border-radius: var(--radius-sm);
    padding: 5px 0;
    width: 48%;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;

    &:hover {
        background-color: ${({$hbg}) => $hbg};
    }
`;

export const UploadButton = styled.button`
    ${buttonDensity}
    display: flex;
    gap: 10px;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 700;
    width: 225px;
    border: 1px solid var(--color-border);
    background-color: var(--color-surface);
    color: var(--color-primary);
    cursor: pointer;
    margin-top: 15px;
`;
