import styled from "styled-components";
import { useOverlay } from "./useOverlay";

// eslint-disable-next-line react/prop-types -- Shared UI accepts controlled props from JavaScript callers.
const Modal = ({ label, onDismiss, children, ...props }) => {
    const panel = useOverlay(true, onDismiss);
    return <Overlay {...props} ref={panel} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1}>{children}</Overlay>;
};

export default Modal;

const Overlay = styled.div`
    position: fixed;
    inset: 0;
    z-index: var(--z-index-modal);
    display: grid;
    place-items: center;
    grid-template-columns: minmax(0, 1fr);
    padding: max(var(--spacing-3), env(safe-area-inset-top)) max(var(--spacing-3), env(safe-area-inset-right)) max(var(--spacing-3), env(safe-area-inset-bottom)) max(var(--spacing-3), env(safe-area-inset-left));
    background: var(--color-overlay);
    overscroll-behavior: contain;

    &:focus { outline: none; }
`;

export const ModalPanel = styled.div`
    inline-size: min(100%, 31.25rem);
    max-block-size: calc(100dvh - 2 * var(--spacing-4));
    overflow: auto;
    overscroll-behavior: contain;
    padding: var(--spacing-4);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    background: var(--color-surface);
    box-shadow: var(--shadow-lg);
    color: var(--color-text-primary);
`;

export const ModalActions = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: var(--spacing-2);
    inline-size: 100%;
`;
