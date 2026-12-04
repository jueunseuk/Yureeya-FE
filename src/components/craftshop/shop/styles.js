import { contentSurface } from "@/common/basic/contentStyles";
import styled from "styled-components";
import { Button } from "@/common/basic/FormControls";

export const Wrapper = styled.div`
    ${contentSurface}
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 20px;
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

export const Text = styled.span`
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
`;

export const QuoteWrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    padding: 15px 20px;
    background-color: var(--color-secondary-subtle);
    gap: 5px;
    border-left: 3px solid var(--color-primary);
`;

export const Icon = styled.img.attrs((props) => {
    src: props.src
})`
    width: ${({$width}) => $width || "15px"};
`;

export { TabList as TabWrapper, Tab as NavigateText } from "@/common/basic/NavigationControls";

export const Filters = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-1) var(--spacing-2);
    inline-size: 100%;
    margin-block-end: var(--spacing-2);
`;

export const IncludePurchased = styled.label`
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-2);
    min-block-size: var(--control-target);
    color: var(--color-text-secondary);
    font: var(--font-label);
    cursor: pointer;
`;

export const SortButton = styled(Button).attrs({ $variant: "ghost", $size: "small" })`
    &[aria-pressed="true"] {
        background: var(--color-primary-subtle);
        color: var(--color-primary);
    }
`;
