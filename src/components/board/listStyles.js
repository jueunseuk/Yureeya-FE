import styled from "styled-components";
import { Button } from "@/common/basic/FormControls";
import { Pagination, PageButton } from "@/common/basic/NavigationControls";
import * as List from "./freeboard/styles";

export { PageButton };
export const PaginationArea = Pagination;
export const Wrapper = List.Wrapper;
export const Table = List.Table;
export const Column = styled(List.Column)`
    &[data-field="board"] { grid-area: 4 / 1 / 5 / -1; }
`;
export const Field = List.Field;
export const Row = List.Row;
export const Comment = List.CommentCount;
export const Action = List.Action;
export const FirstRow = styled.tr`
    border-block-end: 1px solid var(--color-divider);
`;

export const Title = styled.h1`
    font: var(--font-heading-1);
    letter-spacing: -0.03em;
`;

export const Description = styled.p`
    margin-top: var(--spacing-1);
    color: var(--color-text-secondary);
    font: var(--font-content-2);
`;

export const TableHeader = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: var(--spacing-2);
    margin-block: var(--spacing-3);
`;

export const TextArea = styled.div`
    display: flex;
    gap: var(--spacing-1);
`;

export const Text = styled.span`
    font: var(--font-label);
    color: var(--color-text-secondary);
`;

export const SortArea = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-1);
    align-items: center;
`;

export const Sort = styled(Button).attrs({ $variant: "ghost", $size: "small" })`
    font-weight: ${({ $weight }) => $weight || 500};
    color: ${({ $weight }) => $weight ? "var(--color-primary)" : "var(--color-text-secondary)"};
`;
