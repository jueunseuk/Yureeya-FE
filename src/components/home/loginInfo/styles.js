import styled from "styled-components";
import { Button } from "@/common/basic/FormControls";

export const Wrapper = styled.div`
    display: grid;
    gap: var(--spacing-2);
    padding-block-end: var(--spacing-2);
    border-block-end: 1px solid var(--color-divider);
`;

export const ProfileArea = styled.div`
    display: flex;
    align-items: center;
    gap: var(--spacing-2);

    img { flex: none; }
`;

export const VerticalWrapper = styled.div`
    display: grid;
    min-inline-size: 0;
`;

export const HorizontalWrapper = styled.div`
    display: flex;
    gap: ${({ $gap }) => $gap || "0"};
    justify-content: ${({ $jc }) => $jc || "center"};
    align-items: ${({ $ai }) => $ai || "center"};
`;

export const Text = styled.span`
    overflow-wrap: anywhere;
    font-size: ${({ $size }) => $size};
    font-weight: ${({ $weight }) => $weight};
    color: ${({ $color }) => $color || "var(--color-text-primary)"};
`;

export const ProfileName = styled.button`
    padding: 0;
    border: 0;
    background: transparent;
    color: ${({ $color }) => $color || "var(--color-text-primary)"};
    font: var(--font-title-2);
    text-align: start;
    overflow-wrap: anywhere;
    cursor: pointer;

    &:hover { text-decoration: underline; }
`;

export const DotLine = styled.span`
    flex: 1;
    border-bottom: 1px dotted var(--color-border-strong);
    margin: 0 var(--spacing-2);
`;

export const IconArea = styled.div`
    display: grid;
    gap: var(--spacing-1);
    padding-block: var(--spacing-2);
`;

export const Icon = styled.img.attrs({ alt: "" })`
    width: ${({ $width }) => $width || "16px"};
    height: ${({ $height }) => $height || "16px"};
    flex: none;
`;

export const WriteButton = styled(Button)`
    inline-size: 100%;
    margin-block-start: var(--spacing-1);
`;

export const LinkText = styled(Button).attrs({ $variant: "ghost", $size: "small" })`
    color: var(--color-link);
`;

export const QuickLinks = styled.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--spacing-1);
`;

export const ItemBox = styled(Button).attrs({ $variant: "ghost", $size: "small" })`
    justify-content: start;
    text-align: start;
`;

export const AccountDetails = styled.details`
    summary {
        color: var(--color-text-secondary);
        font: var(--font-label);
        padding-block: var(--spacing-2);
        cursor: pointer;
    }
`;
