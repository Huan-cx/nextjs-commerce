"use client";

import {useEffect} from "react";

/**
 * Adds `data-revealed` to every `[data-reveal]` element once it enters the viewport.
 * Styling of the transition lives in AboutUs.module.css.
 */
export default function ScrollReveal() {
    useEffect(() => {
        const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

        if (!("IntersectionObserver" in window)) {
            elements.forEach((el) => el.setAttribute("data-revealed", "true"));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.setAttribute("data-revealed", "true");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {threshold: 0.12, rootMargin: "0px 0px -40px 0px"},
        );

        elements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return null;
}
