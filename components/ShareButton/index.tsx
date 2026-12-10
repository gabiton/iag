"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import { Icon } from "@/components/Icon";

declare global {
    interface Window {
        a2a?: { init: (config: { target: HTMLElement }) => void };
    }
}

export const ShareButton = ({ url, title }: { url: string; title: string }) => {
    const kitRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (kitRef.current && window.a2a) window.a2a.init({ target: kitRef.current });
    }, [url, title]);

    return <>
        <div className="a2a_kit" data-a2a-url={url} data-a2a-title={title} ref={kitRef}>
            <a className="a2a_dd button button--outline" href={`https://www.addtoany.com/share?${new URLSearchParams({ linkurl: url, linkname: title })}`}>
                <span><Icon icon="share" />COMPARTIR</span>
            </a>
        </div>
        <Script src="https://static.addtoany.com/menu/page.js" strategy="afterInteractive" onReady={() => {
            if (kitRef.current && window.a2a) window.a2a.init({ target: kitRef.current });
        }} />
    </>;
};
