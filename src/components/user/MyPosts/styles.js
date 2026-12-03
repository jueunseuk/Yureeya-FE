import { Table as SharedTable, TableRow, TableHeadCell, TableCell } from "@/common/basic/TableStyles";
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

export const HorizontalWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: ${({$jc}) => $jc || "center"};
    align-items: ${({$ai}) => $ai || "center"};
    gap: ${({$gap}) => $gap};
`;

export const VerticalWrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: ${({$jc}) => $jc || "center"};
    align-items: ${({$ai}) => $ai || "center"};
    gap: ${({$gap}) => $gap};
    width: 100%;
`;

export const Text = styled.div`
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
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

export const SortArea = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 5px;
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

    &:hover {
        cursor: pointer;
    }
`;

export const PaginationArea = Pagination;

export const PageButton = SharedPageButton;

export const Icon = styled.img.attrs((props) => {
    src: props.src
    alt: "Icon"
})`
    width: ${({$width}) => $width || "15px"};
    transition: transform 0.6s cubic-bezier(0.4, 0.2, 0.2, 1);
    transform-style: preserve-3d;

    &: hover {
        cursor: pointer;
    };

    ${({ $direction }) =>
    $direction === "ASC"
      ? "transform: rotateX(180deg);"
      : "transform: rotateX(0deg);"};
`;
