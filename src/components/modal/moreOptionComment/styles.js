import styled from "styled-components";
import { IconButton, Button } from "@/common/basic/FormControls";

export const MoreOptionWrapper = styled.div`
    position: relative;
`;

export const MoreIcon = IconButton;

export const OptionBox = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    position: absolute;
    top: 100%;
    right: 0;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    box-shadow: var(--shadow-md);
    border-radius: var(--radius-md);
    z-index: var(--z-index-dropdown);
    width: fit-content;
    padding: 4px 0;
`;

export const OptionButton = styled(Button).attrs({ $variant: "ghost", $size: "small" })`
    width: 100%;
    justify-content: start;
    text-align: start;
    cursor: pointer;
    overflow: hidden;
    white-space: nowrap;

    &:hover {
        background-color: var(--color-surface-hover);
    }
`;
