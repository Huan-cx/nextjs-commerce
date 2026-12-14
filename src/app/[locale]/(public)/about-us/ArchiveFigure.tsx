"use client";

import {useEffect, useState} from "react";
import {createPortal} from "react-dom";
import Image from "next/image";
import styles from "./AboutUs.module.css";

type Props = {
    src: string;
    alt: string;
};

export default function ArchiveFigure({src, alt}: Props) {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) return;

        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false);
        };
        const previousOverflow = document.body.style.overflow;

        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = previousOverflow;
        };
    }, [open]);

    return (
        <>
            <button
                type="button"
                className={styles.archiveMedia}
                onClick={() => setOpen(true)}
                aria-label={alt}
            >
                <Image
                    src={src}
                    alt={alt}
                    width={683}
                    height={1024}
                    sizes="240px"
                    className={styles.archiveImg}
                />
                <span className={styles.archiveZoom} aria-hidden="true">
          <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="6.5"/>
            <path d="M20 20l-4.2-4.2M11 8.5v5M8.5 11h5"/>
          </svg>
        </span>
            </button>

            {open &&
                createPortal(
                    <div
                        className={styles.lightbox}
                        role="dialog"
                        aria-modal="true"
                        aria-label={alt}
                        onClick={() => setOpen(false)}
                    >
                        <button
                            type="button"
                            className={styles.lightboxClose}
                            onClick={() => setOpen(false)}
                            aria-label={alt}
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                            >
                                <path d="M6 6l12 12M18 6L6 18"/>
                            </svg>
                        </button>
                        <div
                            className={styles.lightboxInner}
                            onClick={(event) => event.stopPropagation()}
                        >
                            <Image
                                src={src}
                                alt={alt}
                                width={683}
                                height={1024}
                                sizes="92vw"
                                className={styles.lightboxImg}
                            />
                        </div>
                    </div>,
                    document.body,
                )}
        </>
    );
}
