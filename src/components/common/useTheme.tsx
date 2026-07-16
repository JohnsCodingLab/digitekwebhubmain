"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export type Theme = "dark" | "light";

interface ThemeContextType {
    theme: Theme;
    toggle: () => void;
    isLight: boolean;
}

const STORAGE_KEY = "digitek-hub-theme";
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function CustomThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>("dark");

    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY) as Theme | null;
            if (saved === "light" || saved === "dark") setTheme(saved);
        } catch {
            // localStorage unavailable — stay dark
        }
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle("light", theme === "light");
    }, [theme]);

    const toggle = useCallback(() => {
        setTheme((current) => {
            const next = current === "dark" ? "light" : "dark";
            try {
                localStorage.setItem(STORAGE_KEY, next);
            } catch {
                // ignore
            }
            return next;
        });
    }, []);

    return (
        <ThemeContext.Provider value={{ theme, toggle, isLight: theme === "light" }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) throw new Error("useTheme must be used within a CustomThemeProvider");
    return context;
}
