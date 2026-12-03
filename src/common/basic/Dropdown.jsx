/* eslint-disable react/prop-types -- The controlled option shape belongs to the UI caller. */
import { useEffect, useId, useRef, useState } from "react";
import styled from "styled-components";
import { Button, IconButton } from "./FormControls";

const Dropdown = ({ label, value, options, onChange }) => {
    const [open, setOpen] = useState(false);
    const wrapper = useRef(null);
    const trigger = useRef(null);
    const groupId = useId();
    const selected = options.find((option) => option.value === value);

    useEffect(() => {
        if (!open) return;
        wrapper.current?.querySelector('[aria-pressed="true"]')?.focus();
        const handleOutside = (event) => {
            if (!wrapper.current?.contains(event.target)) setOpen(false);
        };
        document.addEventListener("pointerdown", handleOutside);
        return () => document.removeEventListener("pointerdown", handleOutside);
    }, [open]);

    const close = () => {
        setOpen(false);
        trigger.current?.focus();
    };

    return (
        <Container ref={wrapper} onKeyDown={(event) => {
            if (event.key === "Escape" && open) {
                event.stopPropagation();
                close();
            }
        }} onBlur={(event) => {
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}>
            <IconButton ref={trigger} $size="small" aria-label={label + ": " + selected?.label} title={label + ": " + selected?.label} aria-expanded={open} aria-controls={groupId} onClick={() => setOpen((previous) => !previous)}>
                {selected?.icon}
            </IconButton>
            {open && (
                <Options id={groupId} role="group" aria-label={label}>
                    {options.map((option) => (
                        <Option key={option.value} $size="small" $variant="ghost" aria-pressed={value === option.value} onClick={() => {
                            onChange(option.value);
                            close();
                        }}>
                            {option.icon}
                            <span>{option.label}</span>
                            {value === option.value && <Check aria-hidden="true">✓</Check>}
                        </Option>
                    ))}
                </Options>
            )}
        </Container>
    );
};

export default Dropdown;

const Container = styled.div`
    position: relative;
`;

const Options = styled.div`
    position: absolute;
    inset-block-start: calc(100% + var(--spacing-1));
    inset-inline-end: 0;
    z-index: var(--z-index-dropdown);
    inline-size: max-content;
    min-inline-size: 8rem;
    display: grid;
    gap: var(--spacing-1);
    padding: var(--spacing-1);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background: var(--color-surface);
    box-shadow: var(--shadow-md);
`;

const Option = styled(Button)`
    justify-content: flex-start;
    gap: var(--spacing-2);

    &[aria-pressed="true"] {
        background: var(--color-primary-subtle);
        color: var(--color-primary);
        font-weight: 700;
    }

    svg { inline-size: 16px; block-size: 16px; }
`;

const Check = styled.span`
    margin-inline-start: auto;
`;
