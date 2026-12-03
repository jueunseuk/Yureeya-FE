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

export const Table = styled.table`
    border-collapse: collapse;
    margin-bottom: 7px;
    margin-left: 25px;
`;

export const Row = styled.tr`
    border: 1px solid var(--color-border-strong);
    font-size: 15px;
    text-align: center;
`;

export const HRow = styled.tr`
    border: 1px solid var(--color-border-strong);
    border-bottom: 3px double var(--color-border-strong);
    background-color: var(--color-secondary-subtle);
`;

export const Column = styled.td`
    border: 1px solid var(--color-border-strong);
    padding: 5px 10px;
`;

export const HColumn = styled.th`
    border: 1px solid var(--color-border-strong);
    padding: 7px 10px;
`;
