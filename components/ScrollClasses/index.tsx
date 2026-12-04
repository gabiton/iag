"use client";

import { useEffect } from "react";

export const ScrollClasses = () => {
    useEffect(() => {
        const body = document.body;
        const getScrollPosition = () => Math.max(0, window.scrollY);
        let previousPosition = getScrollPosition();

        body.classList.toggle("scrolled", previousPosition > 50);

        const onScroll = () => {
            const position = getScrollPosition();
            body.classList.toggle("scrolled", position > 50);

            if (position !== previousPosition) {
                body.classList.toggle("scrolled-up", position < previousPosition);
                body.classList.toggle("scrolled-down", position > previousPosition);
            }

            previousPosition = position;
        };

        window.addEventListener("scroll", onScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", onScroll);
            body.classList.remove("scrolled", "scrolled-up", "scrolled-down");
        };
    }, []);

    return null;
};
