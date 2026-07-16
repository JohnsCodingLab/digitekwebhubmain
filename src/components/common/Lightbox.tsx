"use client";

import React, { useEffect, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { IoClose, IoChevronBack, IoChevronForward } from "react-icons/io5";

export interface LightboxItem {
    id: string;
    title: string;
    imageKey?: string;
    tint: string;
}

interface LightboxProps {
    items: LightboxItem[];
    activeIndex: number | null;
    onClose: () => void;
    onNavigate: (index: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onNavigate }: LightboxProps) {
    const isOpen = activeIndex !== null;
    const item = isOpen ? items[activeIndex] : null;

    const goPrev = useCallback(() => {
        if (activeIndex === null) return;
        onNavigate((activeIndex - 1 + items.length) % items.length);
    }, [activeIndex, items.length, onNavigate]);

    const goNext = useCallback(() => {
        if (activeIndex === null) return;
        onNavigate((activeIndex + 1) % items.length);
    }, [activeIndex, items.length, onNavigate]);

    useEffect(() => {
        if (!isOpen) return;
        const original = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowLeft") goPrev();
            if (e.key === "ArrowRight") goNext();
        };
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = original;
            window.removeEventListener("keydown", onKey);
        };
    }, [isOpen, onClose, goPrev, goNext]);

    return (
        <AnimatePresence>
            {isOpen && item && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-8" role="dialog" aria-modal="true" aria-label={item.title}>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/85 backdrop-blur-sm"
                        aria-hidden="true"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92, rotateX: -10 }}
                        animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                        exit={{ opacity: 0, scale: 0.94, rotateX: -6 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformPerspective: 1400 }}
                        className="relative z-10 w-full max-w-4xl"
                    >
                        <div className="relative aspect-[16/10] rounded-[var(--radius-xl)] overflow-hidden shadow-[var(--shadow-xl)]">
                            {item.imageKey ? (
                                <Image src={`/${item.imageKey}.jpg`} alt={item.title} fill className="object-cover" sizes="(max-width: 900px) 100vw, 900px" />
                            ) : (
                                <div
                                    className="w-full h-full flex items-end p-8"
                                    style={{ backgroundColor: item.tint }}
                                >
                                    <p className="text-white text-h3 font-semibold">{item.title}</p>
                                </div>
                            )}
                        </div>

                        <button
                            onClick={onClose}
                            aria-label="Close"
                            className="absolute -top-4 -right-4 sm:top-3 sm:right-3 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black transition-colors"
                        >
                            <IoClose size={20} />
                        </button>
                        <button
                            onClick={goPrev}
                            aria-label="Previous image"
                            className="absolute top-1/2 -translate-y-1/2 -left-2 sm:-left-14 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
                        >
                            <IoChevronBack size={22} />
                        </button>
                        <button
                            onClick={goNext}
                            aria-label="Next image"
                            className="absolute top-1/2 -translate-y-1/2 -right-2 sm:-right-14 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
                        >
                            <IoChevronForward size={22} />
                        </button>

                        <p className="text-center text-white/80 text-body-sm mt-4">{item.title}</p>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
