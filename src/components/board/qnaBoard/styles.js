import { Table as SharedTable, TableRow, TableHeadCell, TableCell } from "@/common/basic/TableStyles";
import { contentSurface } from "@/common/basic/contentStyles";
import { Pagination } from "@/common/basic/NavigationControls";
import { PageButton as SharedPageButton } from "@/common/basic/NavigationControls";
import { buttonDensity } from "@/common/basic/FormControls";
import styled from "styled-components";

export const Wrapper = styled.div`
    ${contentSurface}
    display: flex;
    flex-direction: column;
    align-items: center;
`;

export const HorizontalWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: ${({$jc}) => $jc || "flex-start"};
    align-items: ${({$ai}) => $ai || "flex-start"};
    gap: ${({$gap}) => $gap};
`;

export const VerticalWrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: ${({$jc}) => $jc || "flex-start"};
    align-items: ${({$ai}) => $ai || "flex-start"};
    gap: ${({$gap}) => $gap};
`;

export const Title = styled.div`
    display: flex;
    justify-content: flex-start;
    align-items: center;
    width: 100%;
    font: var(--font-heading-2);
    font-weight: 600;
`;

export const CheckBox = styled.div`
    width: 12px;
    height: 12px;
    background-color: ${({$bg}) => $bg};
    transition: background-color 0.2s ease, border-color 0.2s ease;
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

export const SortArea = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 7px;
`;

export const Sort = styled.span`
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: ${({$weight}) => $weight || "400"};
    cursor: default;
`;

export const Table = SharedTable;

export const Comment = styled.span`
    padding: 1px 4px;
    margin-left: 5px;
    font-size: 10px;
    color: var(--color-danger-fg);
    border: 1px solid var(--color-divider);
    border-radius: var(--radius-sm);
`;

export const FirstRow = TableRow;

export const Row = TableRow;

export const Field = TableHeadCell;

export const Column = styled(TableCell)`
    max-width: 350px;
`;

export const PaginationArea = Pagination;

export const PageButton = SharedPageButton;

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
    margin-bottom: 15px;
`;
