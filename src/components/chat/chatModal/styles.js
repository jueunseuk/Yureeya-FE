import styled, { keyframes } from "styled-components";
import { Tab } from "@/common/basic/NavigationControls";

export const slideUp = keyframes`
    from {
        transform: translateY(40px);
        opacity: 0;
    }
    
    to {
        transform: translateY(0);
        opacity: 1;
    }
`;

export const Wrapper = styled.div`
    position: fixed;
    width: min(360px, calc(100% - 2 * var(--layout-gutter)));
    height: min(70dvh, calc(100dvh - 2 * var(--spacing-4)));
    min-height: min(400px, calc(100dvh - 2 * var(--spacing-4)));
    bottom: max(var(--spacing-4), env(safe-area-inset-bottom));
    right: max(var(--layout-gutter), env(safe-area-inset-right));
    background-color: var(--color-surface);
    border-radius: var(--radius-lg);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
    z-index: var(--z-index-dropdown);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    animation: ${slideUp} var(--duration-slower) var(--ease-out);
`;

export const CancelIcon = styled.img`
    padding: 10px;
    border-radius: var(--radius-sm);
    cursor: pointer;

    &:hover {
        background-color: var(--color-surface-secondary);
    }
`;

export const NavItem = styled(Tab)`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 10px 0;
    margin: var(--spacing-1);
    width: 100%;
    border-radius: var(--radius-lg);
    cursor: pointer;

`;
