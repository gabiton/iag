"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { TagArea } from "@/components/TagArea";
import { TagCategoria } from "@/components/TagCategoria";

type Result = { id: string; title: string; url: string; category: string; areas: { id: string; name: string; tagName?: string | null; color: string | null }[] };

export const GlobalSearch = () => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const closeTimer = useRef<number | null>(null);
    const [closing, setClosing] = useState(false);
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<Result[]>([]);
    const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

    useEffect(() => {
        const dialog = dialogRef.current;
        const open = () => {
            if (closeTimer.current !== null) { window.clearTimeout(closeTimer.current); closeTimer.current = null; }
            setClosing(false);
            if (dialog && !dialog.open) { dialog.showModal(); inputRef.current?.focus(); }
        };
        window.addEventListener("open-site-search", open);
        return () => {
            window.removeEventListener("open-site-search", open);
            if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
        };
    }, []);

    const closeSearch = () => {
        if (!dialogRef.current?.open || closeTimer.current !== null) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            dialogRef.current.close();
            return;
        }
        setClosing(true);
        closeTimer.current = window.setTimeout(() => {
            closeTimer.current = null;
            dialogRef.current?.close();
        }, 300);
    };

    useEffect(() => {
        const value = query.trim();
        if (value.length < 2) { setResults([]); setStatus("idle"); return; }
        const controller = new AbortController();
        setStatus("loading");
        const timer = window.setTimeout(async () => {
            try {
                const response = await fetch(`/api/buscar?q=${encodeURIComponent(value)}`, { signal: controller.signal });
                if (!response.ok) throw new Error("search failed");
                const data = await response.json();
                setResults(data.results);
                setStatus("done");
            } catch {
                if (!controller.signal.aborted) { setResults([]); setStatus("error"); }
            }
        }, 300);
        return () => { window.clearTimeout(timer); controller.abort(); };
    }, [query]);

    return <dialog className={`GlobalSearch${closing ? " is-closing" : ""}`} ref={dialogRef} aria-label="Buscar publicaciones"
        onClose={() => { setClosing(false); setQuery(""); setResults([]); setStatus("idle"); }}
        onCancel={(event) => { event.preventDefault(); closeSearch(); }}
        onClick={(event) => { if (event.target === event.currentTarget) closeSearch(); }}>
        <button type="button" className="GlobalSearch__close" aria-label="Cerrar búsqueda" onClick={closeSearch}><Icon icon="close" /></button>
        <div className="GlobalSearch__content">
            <div className="GlobalSearch__input">
                <input ref={inputRef} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar publicaciones" aria-label="Buscar publicaciones" />
                <Icon icon="search" />
            </div>
            {query.trim().length >= 2 && <div className="GlobalSearch__results" aria-live="polite">
                {status === "loading" && <p>Buscando…</p>}
                {status === "error" && <p>No se pudo realizar la búsqueda. Intentá de nuevo.</p>}
                {status === "done" && results.length === 0 && <p>No se encontraron publicaciones.</p>}
                {status === "done" && results.map((result) => <Link className="GlobalSearch__result" href={result.url} key={result.id} onClick={() => dialogRef.current?.close()}>
                    <span className="GlobalSearch__title">{result.title}</span>
                    <span className="GlobalSearch__tags">
                        <TagCategoria name={result.category} />
                        {result.areas.map((area) => <TagArea key={area.id} name={area.name} tagName={area.tagName} color={area.color} />)}
                    </span>
                </Link>)}
            </div>}
        </div>
    </dialog>;
};
