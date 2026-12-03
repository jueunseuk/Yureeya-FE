import { useEffect, useRef } from "react";

const layers = [];
let bodyOverflow;
const focusable = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';

export const useOverlay = (active, onClose, returnFocus) => {
    const panel = useRef(null);
    const latestClose = useRef(onClose);
    latestClose.current = onClose;

    useEffect(() => {
        const element = panel.current;
        if (!active || !element) return;

        const opener = returnFocus?.current ?? document.activeElement;
        if (layers.length === 0) {
            bodyOverflow = document.body.style.overflow;
            document.body.style.overflow = "hidden";
        }
        layers.push(element);
        const getItems = () => Array.from(element.querySelectorAll(focusable)).filter((item) => item.getClientRects().length && !item.closest("[inert]"));
        const moveFocus = () => (element.querySelector("[data-initial-focus]") ?? element).focus();
        moveFocus();
        const frame = requestAnimationFrame(() => {
            if (!element.contains(document.activeElement)) moveFocus();
        });

        const handleKeys = (event) => {
            if (layers.at(-1) !== element || event.defaultPrevented) return;
            if (event.key === "Escape" && latestClose.current) {
                event.preventDefault();
                latestClose.current();
            }
            if (event.key !== "Tab") return;
            const items = getItems();
            const first = items[0];
            const last = items.at(-1);
            const current = document.activeElement;
            if (!first || (event.shiftKey ? current === first || current === element : current === last)) {
                event.preventDefault();
                (event.shiftKey ? last ?? element : first ?? element).focus();
            }
        };
        const keepFocus = (event) => {
            if (layers.at(-1) === element && !element.contains(event.target)) moveFocus();
        };

        document.addEventListener("keydown", handleKeys);
        document.addEventListener("focusin", keepFocus);
        return () => {
            cancelAnimationFrame(frame);
            document.removeEventListener("keydown", handleKeys);
            document.removeEventListener("focusin", keepFocus);
            const index = layers.lastIndexOf(element);
            const wasTop = index === layers.length - 1;
            layers.splice(index, 1);
            if (layers.length === 0) document.body.style.overflow = bodyOverflow;
            if (wasTop && opener?.isConnected) opener.focus({ preventScroll: true });
        };
    }, [active, returnFocus]);

    return panel;
};
