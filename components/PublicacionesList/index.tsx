"use client";

import { useEffect, useRef, useState } from "react";
import { asText, isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import { FilterDropdown } from "@/components/FilterDropdown";
import type { DropdownOption } from "@/components/FilterDropdown";
import { Icon } from "@/components/Icon";
import { BlogCard } from "@/components/BlogCard";

type Filters = { area: string; category: string; year: string; author: string; search: string };
const initial: Filters = { area: "", category: "", year: "", author: "", search: "" };
const normalize = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function getOptions(publications: Content.NovedadesDocument[]) {
    const areas = new Map<string, string>();
    const categories = new Map<string, string>();
    const authors = new Map<string, string>();
    const years = new Set<string>();
    for (const publication of publications) {
        for (const { category } of publication.data.categories ?? []) {
            if (isFilled.contentRelationship(category) && !category.isBroken && category.data?.name) areas.set(category.uid || category.id, category.data.name);
        }
        const category = publication.data.publication_category;
        if (isFilled.contentRelationship(category) && !category.isBroken && category.data?.name) categories.set(category.uid || category.id, category.data.name);
        for (const { author } of publication.data.authors ?? []) {
            if (isFilled.contentRelationship(author) && !author.isBroken && author.data?.name) authors.set(author.uid || author.id, author.data.name);
        }
        if (publication.data.date) years.add(publication.data.date.slice(0, 4));
    }
    const options = (map: Map<string, string>): DropdownOption[] => [...map].map(([value, label]) => ({ value, label })).sort((a, b) => a.label.localeCompare(b.label, "es"));
    return { area: options(areas), category: options(categories), author: options(authors), year: [...years].sort().reverse().map((year) => ({ value: year, label: year })) };
}

export const PublicacionesFilterBar = ({ publications = [], onChange, hideFilter, value }: { publications?: Content.NovedadesDocument[]; onChange?: (filters: Filters) => void; hideFilter?: "area" | "author"; value?: Filters }) => {
    const [localFilters, setLocalFilters] = useState(initial);
    const filters = value ?? localFilters;
    const options = getOptions(publications);
    const change = (field: keyof Filters, nextValue: string) => {
        const updated = { ...filters, [field]: nextValue };
        if (!value) setLocalFilters(updated);
        onChange?.(updated);
    };
    return <div className="Publicaciones__content__filter">
        {hideFilter !== "area" && <FilterDropdown label="Área" icon={<Icon icon="area" />} options={[{ value: "", label: "Todas las áreas" }, ...options.area]} value={filters.area} onChange={(value) => change("area", value)} disabled={!options.area.length} />}
        <FilterDropdown label="Categoría" icon={<Icon icon="categoria" />} options={[{ value: "", label: "Todas las categorías" }, ...options.category]} value={filters.category} onChange={(value) => change("category", value)} disabled={!options.category.length} />
        <FilterDropdown label="Fecha" icon={<Icon icon="fecha" />} options={[{ value: "", label: "Todos los años" }, ...options.year]} value={filters.year} onChange={(value) => change("year", value)} disabled={!options.year.length} />
        {hideFilter !== "author" && <FilterDropdown label="Autor" icon={<Icon icon="autor" />} options={[{ value: "", label: "Todos los autores" }, ...options.author]} value={filters.author} onChange={(value) => change("author", value)} disabled={!options.author.length} />}
        <div className="input"><Icon icon="search" /><input type="search" placeholder="Buscar por nombre" aria-label="Buscar publicaciones por nombre" value={filters.search} onChange={(event) => change("search", event.target.value)} /></div>
    </div>;
};

export const PublicacionesList = ({ publications, hideFilter }: { publications: Content.NovedadesDocument[]; hideFilter?: "area" | "author" }) => {
    const [filters, setFilters] = useState(initial);
    const [page, setPage] = useState(1);
    const initialized = useRef(false);
    const gridRef = useRef<HTMLDivElement>(null);
    const paramsMap: Record<keyof Filters, string> = { area: "area", category: "categoria", year: "anio", author: "autor", search: "buscar" };
    useEffect(() => {
        const read = () => {
            const params = new URLSearchParams(window.location.search);
            const next = { ...initial };
            for (const key of Object.keys(paramsMap) as (keyof Filters)[]) next[key] = key === hideFilter ? "" : params.get(paramsMap[key]) || "";
            setFilters(next);
            const number = Number(params.get("pagina"));
            setPage(Number.isSafeInteger(number) && number > 0 ? number : 1);
            initialized.current = true;
        };
        read();
        window.addEventListener("popstate", read);
        return () => window.removeEventListener("popstate", read);
    }, [hideFilter]);
    const writeUrl = (next: Filters, nextPage: number, replace = false) => {
        if (!initialized.current) return;
        const url = new URL(window.location.href);
        for (const key of Object.keys(paramsMap) as (keyof Filters)[]) {
            if (next[key] && key !== hideFilter) url.searchParams.set(paramsMap[key], next[key]);
            else url.searchParams.delete(paramsMap[key]);
        }
        if (nextPage > 1) url.searchParams.set("pagina", String(nextPage)); else url.searchParams.delete("pagina");
        if (url.href !== window.location.href) window.history[replace ? "replaceState" : "pushState"](null, "", url);
    };
    const pageSize = 9;
    const filtered = publications.filter((publication) => {
        const data = publication.data;
        return (!filters.area || (data.categories ?? []).some(({ category }) => isFilled.contentRelationship(category) && (category.uid === filters.area || category.id === filters.area)))
            && (!filters.category || (isFilled.contentRelationship(data.publication_category) && (data.publication_category.uid === filters.category || data.publication_category.id === filters.category)))
            && (!filters.author || (data.authors ?? []).some(({ author }) => isFilled.contentRelationship(author) && (author.uid === filters.author || author.id === filters.author)))
            && (!filters.year || data.date?.startsWith(filters.year))
            && (!filters.search.trim() || normalize(asText(data.title)).includes(normalize(filters.search.trim())));
    });
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const currentPage = Math.min(page, totalPages);
    const visible = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    const changePage = (nextPage: number) => {
        setPage(nextPage);
        writeUrl(filters, nextPage);
        gridRef.current?.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
            block: "start",
        });
    };
    return <>
        <PublicacionesFilterBar publications={publications} hideFilter={hideFilter} value={filters} onChange={(updated) => { writeUrl(updated, 1, updated.search !== filters.search); setFilters(updated); setPage(1); }} />
        <div className="Publicaciones__content__grid" ref={gridRef} aria-live="polite">
            {visible.length ? visible.map((publication) => <BlogCard key={publication.id} publication={publication} />) : <p>No se encontraron publicaciones.</p>}
        </div>
        <div className="Publicaciones__content__pagination">
            <div className="Publicaciones__content__pagination__count" role="status">Página {currentPage} de {totalPages}</div>
            <nav className="Publicaciones__content__pagination__nav" aria-label="Paginación de publicaciones">
                <button className="button button--outline" type="button" disabled={currentPage <= 1} onClick={() => changePage(currentPage - 1)}><span>Anterior</span></button>
                <button className="button button--outline" type="button" disabled={currentPage >= totalPages} onClick={() => changePage(currentPage + 1)}><span>Siguiente</span></button>
            </nav>
        </div>
    </>;
};
