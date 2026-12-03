import { buttonDensity } from "@/common/basic/FormControls";
import { fieldControl } from "@/common/basic/FormControls";
import styled from "styled-components";

export const Table = styled.table`
    width: 100%;    
    border-collapse: collapse;
    border-top: 2px solid var(--color-border-strong);
`;

export const Row = styled.tr`
    border-top: 1px solid var(--color-divider);
    transition: background-color 0.2s ease;
    height: 100%;

    &:hover {
        background-color: var(--color-surface-secondary);
    }
`;

export const Column = styled.td`
    padding: 8px 0;
    text-align: ${({$align}) => $align || "center"};
    font-size: 13px;
    color: ${({$color}) => $color || "var(--color-text-primary)"};
    font-weight: ${({$weight}) => $weight || "400"};
`;

export const FirstRow = styled.tr`
    border-top: 1px solid var(--color-border-strong);
    border-bottom: 1px solid var(--color-border-strong);
`;

export const Button = styled.button`
    ${buttonDensity}
    outline: none;
    font-size: ${({$size}) => $size};
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
`; 

export const Select = styled.select`
    ${fieldControl}
    cursor: pointer;
    font-weight: 600;
`;
    
export const Option = styled.option`
    font-size: 13px;
`;
