import { contentSurface } from "@/common/basic/contentStyles";
import styled from "styled-components";

export const Wrapper = styled.div`
    ${contentSurface}
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 20px;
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

export { TabList as TabWrapper, Tab as NavigateText } from "@/common/basic/NavigationControls";

export const AchievementItem = styled.div`
    width: 200px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 10px;
    border-radius: var(--radius-md);
    transition: background-color var(--transition-fast), color var(--transition-fast);
    border: 1px solid var(--color-border);

    &:hover {
        scale: 1.01;
        box-shadow: 0 0 16px rgba(0, 0, 0, 0.1);
    }
`;
