"use client";

import { useEffect, useId, useRef, useState } from "react";
import { MobileMenuButton } from "../Header/MobileMenuButton";
import {
    defaultNavigationItems,
    type NavigationItem,
    type SocialLink,
} from "../siteSettings";
import { Icon } from "@/components/Icon";

export function Menu({
    items = defaultNavigationItems,
}: {
    items?: NavigationItem[];
    socialLinks?: SocialLink[];
}) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const navRef = useRef<HTMLElement>(null);
    const id = useId();
    const toggleDropdown = (index: number) => {
        setOpenIndex((current) => current === index ? null : index);
    };

    useEffect(() => {
        const closeOutside = (event: PointerEvent) => {
            if (!navRef.current?.contains(event.target as Node))
                setOpenIndex(null);
        };
        document.addEventListener("pointerdown", closeOutside);
        return () => document.removeEventListener("pointerdown", closeOutside);
    }, []);

    const closeMenu = () => {
        setOpenIndex(null);
        document.body.classList.remove("menu-open");
    };

    return (
        <nav
            ref={navRef}
            className="main-menu"
            aria-label="Navegación principal"
            onKeyDown={(event) => {
                if (event.key === "Escape" && openIndex !== null) {
                    navRef.current
                        ?.querySelector<HTMLButtonElement>(
                            `[aria-controls="${id}-${openIndex}"]`,
                        )
                        ?.focus();
                    setOpenIndex(null);
                    event.stopPropagation();
                }
            }}
        >
            <MobileMenuButton />
            <div className="main-menu__cont">
                <ul className="main-menu__menu">
                    {items.map((item, index) => {
                        const hasChildren = Boolean(item.children?.length);
                        const expanded = openIndex === index;
                        return (
                            <li
                                className={`main-menu__item${expanded ? " is-open" : ""}`}
                                key={`${item.label}-${index}`}
                                onBlur={(event) => {
                                    if (
                                        !event.currentTarget.contains(
                                            event.relatedTarget as Node,
                                        )
                                    )
                                        setOpenIndex((current) =>
                                            current === index ? null : current,
                                        );
                                }}
                            >
                                <div className="main-menu__item-top">
                                    {hasChildren && item.href === "#" ? (
                                        <button
                                            className="main-menu__label"
                                            type="button"
                                            aria-expanded={expanded}
                                            aria-controls={`${id}-${index}`}
                                            onClick={() => toggleDropdown(index)}
                                        >
                                            {item.label}
                                            <span>
                                                <Icon icon="menudd" />
                                            </span>
                                        </button>
                                    ) : (
                                        <a
                                            href={item.href}
                                            target={item.target}
                                            rel={
                                                item.target === "_blank"
                                                    ? "noopener noreferrer"
                                                    : undefined
                                            }
                                            onClick={closeMenu}
                                        >
                                            {item.label}
                                        </a>
                                    )}
                                    {hasChildren && item.href !== "#" && (
                                        <button
                                            className="main-menu__toggle"
                                            type="button"
                                            aria-label={`Desplegar ${item.label}`}
                                            aria-expanded={expanded}
                                            aria-controls={`${id}-${index}`}
                                            onClick={() => toggleDropdown(index)}
                                        >
                                            <span>
                                                <Icon icon="menudd" />
                                            </span>
                                        </button>
                                    )}
                                </div>
                                {hasChildren && (
                                    <ul
                                        className="main-menu__dropdown"
                                        id={`${id}-${index}`}
                                    >
                                        {item.children!.map(
                                            (child, childIndex) => (
                                                <li
                                                    key={`${child.href}-${childIndex}`}
                                                >
                                                    <a
                                                        href={child.href}
                                                        target={child.target}
                                                        rel={
                                                            child.target ===
                                                            "_blank"
                                                                ? "noopener noreferrer"
                                                                : undefined
                                                        }
                                                        onClick={closeMenu}
                                                    >
                                                        {child.label}
                                                    </a>
                                                </li>
                                            ),
                                        )}
                                    </ul>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </div>
        </nav>
    );
}
