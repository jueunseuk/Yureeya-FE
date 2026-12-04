import { contentSurface } from "@/common/basic/contentStyles";
import { Button } from "@/common/basic/FormControls";
import { Pagination } from "@/common/basic/NavigationControls";
import { PageButton as SharedPageButton } from "@/common/basic/NavigationControls";
import styled from "styled-components";
import { MediaGrid } from "@/common/basic/MediaGrid";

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

export const Header = styled.div`
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-2);
    inline-size: 100%;
    margin-block-start: var(--spacing-4);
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

export const GalleryUploadButton = styled(Button).attrs({ $variant: "primary", $size: "small" })``;

export const Icon = styled.img`
    width: 11px;
    height: 11px;
`;

export const SortArea = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-1);
`;

export const Sort = styled(Button).attrs({ $variant: "ghost", $size: "small" })`
    &[aria-pressed="true"] {
        color: var(--color-primary);
        background: var(--color-primary-subtle);
    }
`;

export const GalleryArea = styled(MediaGrid)`
    border-block-start: 1px solid var(--color-divider);
    padding-block-start: var(--spacing-3);
`;

export const PaginationArea = Pagination;

export const PageButton = SharedPageButton;
