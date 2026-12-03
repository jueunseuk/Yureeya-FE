import { Table as SharedTable, TableRow, TableCell } from "@/common/basic/TableStyles";
import { Button as SharedButton, fieldControl } from "@/common/basic/FormControls";
import styled from "styled-components";

export const Table = SharedTable;

export const Row = TableRow;

export const Column = TableCell;

export const FirstRow = TableRow;

export const Button = styled(SharedButton).attrs({ $size: "small" })``;

export const Select = styled.select`
    ${fieldControl}
    cursor: pointer;
    font-weight: 600;
`;
    
export const Option = styled.option`
    font-size: 13px;
`;
