"use client";

import * as React from "react";
import { FaSun, FaMoon } from "react-icons/fa6";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./useTheme";

export function ThemeToggle({ className = "" }: { className?: string }) {
    const { toggle, isLight } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => setMounted(true), []);

    if (!mounted) {
        return <div className={`w-9 h-9 rounded-md bg-[var(--color-border)] ${className}`} aria-hidden="true" />;
    }

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
            className={`w-9 h-9 rounded-md flex items-center justify-center border border-[var(--color-border)] bg-[var(--color-bg-card)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors focus:outline-none focus:ring-1 focus:ring-[var(--color-brand)] ${className}`}
        >
            <AnimatePresence mode="wait" initial={false}>
                {isLight ? (
                    <motion.span key="moon" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.12 }}>
                        <FaMoon size={14} className="text-[var(--color-brand)]" />
                    </motion.span>
                ) : (
                    <motion.span key="sun" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.12 }}>
                        <FaSun size={14} className="text-[var(--color-text-secondary)]" />
                    </motion.span>
                )}
            </AnimatePresence>
        </button>
    );
}
