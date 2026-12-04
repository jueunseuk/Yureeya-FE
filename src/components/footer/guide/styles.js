import { Table as SharedTable, TableRow, TableCell, TableHeadCell } from "@/common/basic/TableStyles";
import styled from "styled-components";
import { documentSurface } from "@/common/basic/contentStyles";

export const Wrapper = styled.div`
    ${documentSurface}
    display: grid;
    gap: var(--spacing-3);
`;

export const Blank = styled.br`
    line-height: 170%;
`;

export const Contour = styled.hr`
    width: 100%;
    border: 0;
    background-color: var(--color-primary);
    height: 3px;
    margin: 15px 0;
    width: 50%;
`

export const Title = styled.h1`
    font: var(--font-heading-2);
`;

export const SubTitle = styled.span`
    font-size: 16px;
    font-weight: 600;
    color: var(--color-danger-fg);
`;

export const Text = styled.span`
    font-size: ${({$size}) => $size || "15px"};
    font-weight: ${({$weight}) => $weight || "500"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
`;

export const List = styled.ol`
    
`;

export const FirstListItem = styled.li`
    margin-left: 10px;
    margin-bottom: 5px;
    font-size: 15px;
    font-weight: 600;
    color: #505050;
    list-style: none;
`;
    
export const SecondListItem = styled.li`
    margin-left: 27px;
    margin-bottom: 5px;
    font-size: 15px;
    color: #505050;
    list-style: none;
`;

export const ThirdListItem = styled.li`
    margin-left: 42px;
    margin-bottom: 5px;
    font-size: 15px;
    color: #505050;
    list-style: none;
`;

export const FourthListItem = styled.li`
    margin-left: 53px;
    margin-bottom: 5px;
    font-size: 15px;
    color: #505050;
    list-style: none;
`;

export const Link = styled.a`
    text-decoration: none;
    color: #505050;
    &:hover {
        text-decoration: underline;
    }
`;

export const Table = styled(SharedTable)`
    margin-bottom: 7px;
`;

export const Row = TableRow;

export const HRow = TableRow;

export const Column = TableCell;

export const HColumn = TableHeadCell;
