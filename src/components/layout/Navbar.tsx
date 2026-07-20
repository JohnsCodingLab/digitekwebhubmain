"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { HiArrowRight } from "react-icons/hi2";
import { NAV_LINKS, SITE_CONFIG } from "@/src/lib/constants";
import { Button } from "@/src/components/common/Button";
import { ThemeToggle } from "@/src/components/common/ThemeToggle";
import { mobileMenuVariants } from "@/src/lib/animations";
import { useTheme } from "../common/useTheme";

export default function Navbar() {
    const { isLight } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const lastScrollY = useRef(0);
    const ticking = useRef(false);
    const pathname = usePathname();

    const handleScroll = useCallback(() => {
        if (!ticking.current) {
            ticking.current = true;
            requestAnimationFrame(() => {
                const currentScrollY = window.scrollY;
                if (Math.abs(currentScrollY - lastScrollY.current) > 5) {
                    setScrolled(currentScrollY > 40);
                    lastScrollY.current = currentScrollY;
                }
                ticking.current = false;
            });
        }
    }, []);

    useEffect(() => {
        setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [handleScroll]);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) setIsOpen(false);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => setIsOpen(false), [pathname]);
    useEffect(() => setMounted(true), []);

    const toggleMenu = () => setIsOpen((p) => !p);
    const closeMenu = () => setIsOpen(false);
    const isActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname.startsWith(href);
    const src = isLight ? "/LightLogo.png" : "/DigitekLogo.png";

    return (
        <nav
            aria-label="Main navigation"
            className="fixed top-0 left-0 w-full z-50 transition-all duration-300"
            style={
                scrolled && !isOpen
                    ? {
                          background:
                              "color-mix(in srgb, var(--color-bg) 72%, transparent)",
                          backdropFilter: "blur(20px)",
                          WebkitBackdropFilter: "blur(20px)",
                          borderBottom: "1px solid var(--color-border)",
                          boxShadow:
                              "0 1px 0 rgba(163,0,5,0.15), 0 8px 32px rgba(0,0,0,0.12)",
                      }
                    : {
                          background: "var(--color-bg)",
                          borderBottom: "1px solid transparent",
                      }
            }
        >
            <div className="mx-auto max-w-7xl px-6 h-[var(--navbar-height)] flex items-center justify-between">
                <Link
                    href="/"
                    aria-label="Digitek Hub — home"
                    onClick={closeMenu}
                    className="flex-shrink-0"
                >
                    <Image
                        src={src}
                        alt="Digitek Hub"
                        width={150}
                        height={44}
                        priority
                        className={mounted ? "" : "opacity-0"}
                    />
                </Link>

                <div className="hidden md:flex items-center gap-1" role="list">
                    {NAV_LINKS.map((link) => {
                        const active = !link.external && isActive(link.href);
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                role="listitem"
                                target={link.external ? "_blank" : undefined}
                                rel={
                                    link.external
                                        ? "noopener noreferrer"
                                        : undefined
                                }
                                className={[
                                    "relative px-3.5 py-1.5 text-sm font-medium rounded-[var(--radius-sm)]",
                                    "transition-all duration-200",
                                    active
                                        ? "text-[var(--color-text-primary)]"
                                        : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-border)]",
                                ].join(" ")}
                            >
                                {link.label}
                                {active && (
                                    <span
                                        className="absolute bottom-[-1px] left-3.5 right-3.5 h-[2px] rounded-full"
                                        style={{
                                            background: "var(--color-brand)",
                                            boxShadow:
                                                "0 0 8px var(--color-brand-glow)",
                                        }}
                                    />
                                )}
                            </Link>
                        );
                    })}
                </div>

                <div className="hidden md:flex items-center gap-3">
                    <ThemeToggle />
                    <Button
                        href={SITE_CONFIG.bookingUrl}
                        external
                        variant="primary"
                        size="md"
                        className="group flex items-center gap-2"
                        aria-label="Book a free consultation"
                    >
                        Book A Consultation
                        <HiArrowRight
                            size={14}
                            className="transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                    </Button>
                </div>

                <div className="md:hidden flex items-center gap-3">
                    <ThemeToggle />
                    <button
                        onClick={toggleMenu}
                        className="flex items-center text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] p-1.5 rounded-[var(--radius-sm)] transition-colors hover:bg-[var(--color-border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)]"
                        aria-label={
                            isOpen
                                ? "Close navigation menu"
                                : "Open navigation menu"
                        }
                        aria-expanded={isOpen}
                        aria-controls="mobile-menu"
                    >
                        {isOpen ? (
                            <AiOutlineClose size={22} />
                        ) : (
                            <AiOutlineMenu size={22} />
                        )}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id="mobile-menu"
                        role="navigation"
                        aria-label="Mobile navigation"
                        variants={mobileMenuVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                        className="md:hidden bg-[var(--color-bg-elevated)] border-t border-[var(--color-border)] overflow-hidden"
                    >
                        <div className="px-4 py-2 flex flex-col">
                            {NAV_LINKS.map((link) => {
                                const active =
                                    !link.external && isActive(link.href);
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        target={
                                            link.external ? "_blank" : undefined
                                        }
                                        rel={
                                            link.external
                                                ? "noopener noreferrer"
                                                : undefined
                                        }
                                        onClick={closeMenu}
                                        className={[
                                            "flex items-center justify-between py-3.5 px-3 text-sm font-medium",
                                            "border-l-2 rounded-r-[var(--radius-sm)] transition-all duration-150",
                                            active
                                                ? "text-[var(--color-text-primary)] border-[var(--color-brand)] bg-[var(--color-brand-muted)]"
                                                : "text-[var(--color-text-secondary)] border-transparent hover:text-[var(--color-text-primary)] hover:border-[var(--color-brand)] hover:bg-[var(--color-border)]",
                                        ].join(" ")}
                                    >
                                        {link.label}
                                    </Link>
                                );
                            })}
                            <div className="pt-4 pb-3 px-1">
                                <Button
                                    href={SITE_CONFIG.bookingUrl}
                                    external
                                    variant="primary"
                                    size="md"
                                    className="w-full justify-center gap-2"
                                    aria-label="Book a free consultation"
                                >
                                    Book A Consultation{" "}
                                    <HiArrowRight size={14} />
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
