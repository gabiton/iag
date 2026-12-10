"use client";
import { Icon } from "@/components/Icon";

export const SearchButton = () => <button type="button" className="header__right__search" aria-label="Abrir búsqueda" aria-haspopup="dialog" onClick={() => window.dispatchEvent(new Event("open-site-search"))}><Icon icon="search" /></button>;
