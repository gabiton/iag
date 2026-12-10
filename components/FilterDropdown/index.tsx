"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";

export type DropdownOption = { value: string; label: string };
type Props = {
    label: string;
    options: DropdownOption[];
    value: string;
    onChange: (value: string) => void;
    icon?: ReactNode;
    disabled?: boolean;
};

export const FilterDropdown = ({ label, options, value, onChange, icon, disabled = false }: Props) => {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(0);
    const rootRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const id = useId();
    const selected = options.find((option) => option.value === value);

    useEffect(() => {
        if (!open) return;
        const closeOutside = (event: PointerEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
        };
        document.addEventListener("pointerdown", closeOutside);
        return () => document.removeEventListener("pointerdown", closeOutside);
    }, [open]);

    useEffect(() => {
        if (open) document.getElementById(`${id}-option-${active}`)?.scrollIntoView({ block: "nearest" });
    }, [open, active, id]);

    const show = () => {
        setActive(Math.max(0, options.findIndex((option) => option.value === value)));
        setOpen(true);
    };
    const choose = (index: number) => {
        if (!options[index]) return;
        onChange(options[index].value);
        setOpen(false);
        triggerRef.current?.focus();
    };

    return <div className="FilterDropdown" ref={rootRef} onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false);
    }}>
        <button type="button" className={`FilterDropdown__trigger${value ? " is-selected" : ""}`} ref={triggerRef}
            role="combobox" aria-label={label} aria-haspopup="listbox" aria-expanded={open}
            aria-controls={`${id}-list`} aria-activedescendant={open && options[active] ? `${id}-option-${active}` : undefined}
            disabled={disabled || !options.length}
            onClick={() => open ? setOpen(false) : show()}
            onKeyDown={(event) => {
                if (event.key === "Escape") { setOpen(false); event.preventDefault(); return; }
                if (event.key === "Tab") { setOpen(false); return; }
                if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
                    event.preventDefault();
                    if (!open) { show(); return; }
                    setActive((current) => event.key === "Home" ? 0 : event.key === "End" ? options.length - 1
                        : (current + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
                } else if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    if (open) choose(active); else show();
                } else if (event.key.length === 1) {
                    const index = options.findIndex((option) => option.label.toLocaleLowerCase("es").startsWith(event.key.toLocaleLowerCase("es")));
                    if (index >= 0) { event.preventDefault(); setOpen(true); setActive(index); }
                }
            }}>
            {icon && <span className="FilterDropdown__icon" aria-hidden="true">{icon}</span>}
            <span className="FilterDropdown__value">{value ? selected?.label || label : label}</span>
            <svg className="FilterDropdown__arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 9 7 7 7-7" stroke="currentColor" strokeWidth="1.5" /></svg>
        </button>
        {open && <ul className="FilterDropdown__options" role="listbox" aria-label={label} id={`${id}-list`}>
            {options.map((option, index) => <li role="option" aria-selected={value === option.value}
                className={`FilterDropdown__option${index === active ? " is-active" : ""}`}
                id={`${id}-option-${index}`} key={option.value} title={option.label}
                onPointerMove={() => setActive(index)} onMouseDown={(event) => event.preventDefault()} onClick={() => choose(index)}>
                {option.label}
            </li>)}
        </ul>}
    </div>;
};
