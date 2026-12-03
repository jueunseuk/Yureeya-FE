import { contentSurface } from "@/common/basic/contentStyles";
import { Pagination } from "@/common/basic/NavigationControls";
import { PageButton as SharedPageButton } from "@/common/basic/NavigationControls";
import styled from "styled-components";
import { IconButton, TextField } from "@/common/basic/FormControls";

export const Wrapper = styled.div`
    ${contentSurface}
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: var(--spacing-4);
`;

export const SearchInput = styled(TextField)`
    flex: 1;
`;

export const SearchButton = IconButton;

export const SelectItem = styled.button`
    display: flex;
    justify-content: space-between;
    gap: 3px;
    align-items: center;
    min-block-size: var(--control-small);
    border: 1px solid transparent;
    color: var(--color-text-primary);
    padding: 8px;
    font-size: 13px;
    font-weight: ${({$select}) => $select ? "600" : "400"};
    border-radius: var(--radius-sm);
    cursor: pointer;
    background-color: ${({$select}) => $select ? "var(--color-primary-subtle)" : "var(--color-surface)"};
    transition: background-color 0.2s ease;

    &:hover {
        background-color: var(--color-surface-hover);
    }
`;

export const PaginationArea = Pagination;

export const PageButton = SharedPageButton;
