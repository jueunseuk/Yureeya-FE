import { contentSurface } from "@/common/basic/contentStyles";
import { Pagination } from "@/common/basic/NavigationControls";
import { PageButton as SharedPageButton } from "@/common/basic/NavigationControls";
import styled from "styled-components";

export const Wrapper = styled.div`
    ${contentSurface}
    display: flex;
    flex-direction: column;
    align-items: center;
`;

export const Title = styled.div`
    display: flex;
    justify-content: flex-start;
    align-items: center;
    width: 100%;
    font: var(--font-heading-2);
    font-weight: 600;
`;

export const Description = styled.div`
    display: flex;
    justify-content: flex-start;
    align-items: center;
    width: 100%;
    font-size: 13px;
    margin-top: 10px;
`;

export const TableHeader = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    width: 100%;
    height: 20px;
    margin-top: 20px;
`;

export const TextArea = styled.div`
    display: flex;
    align-items: center;
`;

export const Text = styled.div`
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
`;

export const Table = styled.table`
    width: 100%;
    border-collapse: collapse;
`;

export const Comment = styled.span`
    padding: 1px 4px;
    margin-left: 5px;
    font-size: 10px;
    color: var(--color-danger-fg);
    border: 1px solid var(--color-divider);
    border-radius: var(--radius-sm);
`;

export const FirstRow = styled.tr`
    border-top: 1px solid var(--color-border-strong);
    border-bottom: 1px solid var(--color-border-strong);
`;

export const Row = styled.tr`
    border-bottom: 1px solid var(--color-divider);
    width: 100%;
    background-color: ${({$fixed}) => $fixed ? "#fff9f9" : "var(--color-surface)"};

    &:hover {
        background-color: rgb(250, 250, 250);;
    }
`;

export const Field = styled.th`
    font-size: 14px;
    padding: 8px;
    text-align: ${({$align}) => $align || "center"};
`;

export const Column = styled.td`
    font-size: ${({$size}) => $size || "13px"};
    max-width: 350px;
    padding: 8px 0;
    text-align: ${({$align}) => $align || "center"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
    overflow-x: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

export const PaginationArea = Pagination;

export const PageButton = SharedPageButton;
