"use client";

import { useEffect, useState } from "react";

const DEFAULT_BREAKPOINT = 750;

function useIsMobile(breakpoint = DEFAULT_BREAKPOINT) {
    const [isMobile, setIsMobile] = useState<boolean | null>(null);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < breakpoint);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, [breakpoint]);

    return isMobile;
}

type ResponsiveProps = { children: React.ReactNode; breakpoint?: number };

export const Desktop = ({ children, breakpoint }: ResponsiveProps) => {
    const isMobile = useIsMobile(breakpoint);
    if (isMobile === null || isMobile) return null;
    return <>{children}</>;
};

export const Mobile = ({ children, breakpoint }: ResponsiveProps) => {
    const isMobile = useIsMobile(breakpoint);
    if (isMobile === null || !isMobile) return null;
    return <>{children}</>;
};
