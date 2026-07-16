"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
    motion,
    useScroll,
    useTransform,
    useReducedMotion,
} from "framer-motion";
import { HiArrowRight } from "react-icons/hi2";
import { SITE_CONFIG } from "@/src/lib/constants";
import { Button } from "@/src/components/common/Button";
import { staggerContainer, fadeInUp } from "@/src/lib/animations";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const shouldReduceMotion = useReducedMotion();

    // Tracks scroll progress as the hero travels from the top of the viewport
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
    const gridY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

    // Straight push-back mapping (no tilting)
    const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
    const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
    const contentOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.25]);

    return (
        <div
            ref={containerRef}
            className="relative w-full min-h-[720px] flex items-center bg-[var(--color-bg)] overflow-hidden"
            style={{ marginTop: "var(--navbar-height)", perspective: 1200 }}
        >
            {/* Depth layer 1 - glow, moves slowest (furthest back) */}
            <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                    y: glowY,
                    background:
                        "radial-gradient(ellipse 70% 60% at 80% 30%, rgba(163,0,5,0.14) 0%, transparent 70%), radial-gradient(ellipse 50% 50% at 10% 80%, rgba(163,0,5,0.07) 0%, transparent 70%)",
                }}
                aria-hidden="true"
            />

            {/* Depth layer 2 - grid, moves faster (mid-ground) */}
            <motion.div
                className="absolute inset-0 opacity-[0.04] pointer-events-none"
                style={{
                    y: gridY,
                    backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                }}
                aria-hidden="true"
            />

            {/* Floating 3D accent shapes */}
            {!shouldReduceMotion && (
                <>
                    <motion.div
                        className="absolute top-[18%] right-[8%] w-40 h-40 rounded-[28%] border border-[var(--color-brand)]/25 hidden lg:block"
                        style={{ transformPerspective: 800 }}
                        animate={{ rotateX: [0, 360], rotateY: [0, 360] }}
                        transition={{
                            duration: 22,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        aria-hidden="true"
                    />
                    <motion.div
                        className="absolute bottom-[14%] right-[20%] w-24 h-24 rounded-full border border-white/10 hidden lg:block"
                        style={{ transformPerspective: 800 }}
                        animate={{ rotateX: [360, 0], rotateY: [0, 360] }}
                        transition={{
                            duration: 16,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        aria-hidden="true"
                    />
                </>
            )}

            {/* Foreground content - scales down straight and fades as you scroll past */}
            <motion.div
                className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 py-20"
                style={{
                    y: contentY,
                    scale: contentScale,
                    opacity: contentOpacity,
                    transformOrigin: "top center",
                }}
            >
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="max-w-3xl"
                >
                    <motion.div
                        variants={fadeInUp}
                        className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 border border-white/12 rounded-full bg-white/5 backdrop-blur-md"
                    >
                        <span
                            className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand)] shadow-[0_0_6px_var(--color-brand)]"
                            aria-hidden="true"
                        />
                        <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/60">
                            Digital Transformation Partner
                        </span>
                    </motion.div>

                    <motion.h1
                        variants={fadeInUp}
                        className="text-h1 text-white mb-5"
                    >
                        Transform Your Business with Technology That{" "}
                        <span className="text-gradient-brand">
                            Delivers Results and Revenue
                        </span>
                    </motion.h1>

                    <motion.p
                        variants={fadeInUp}
                        className="text-body-lg text-white/60 max-w-xl mb-9"
                    >
                        From custom software and AI-powered automation to CRM,
                        cloud infrastructure, and digital marketing—we help
                        ambitious businesses eliminate manual work, improve
                        customer experience, and accelerate growth.
                    </motion.p>

                    <motion.div
                        variants={fadeInUp}
                        className="flex flex-col sm:flex-row items-start gap-4 mb-12"
                    >
                        <Button
                            href={SITE_CONFIG.bookingUrl}
                            external
                            variant="primary"
                            size="lg"
                            className="group gap-2"
                        >
                            Get Free Consultation
                            <HiArrowRight
                                size={16}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Button>
                        <Link
                            href={SITE_CONFIG.bookingUrl}
                            className="group inline-flex items-center gap-2 px-6 py-4 border border-white/15 text-white/75 hover:text-white hover:border-white/30 hover:bg-white/5 font-medium text-sm rounded-[var(--radius-md)] transition-all"
                        >
                            Book a Strategy Call
                            <HiArrowRight
                                size={16}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Link>
                    </motion.div>

                    {/* <motion.div
                        variants={fadeInUp}
                        className="pt-8 mt-8 border-t border-white/10 max-w-2xl"
                    >
                        <p className="text-white/80 font-medium text-lg mb-2">
                            Trusted by startups, SMEs, and enterprise
                            businesses.
                        </p>
                        <p className="text-white/50 text-sm">
                            Instead of just selling technology, we build systems
                            that make businesses more profitable.
                        </p>
                    </motion.div> */}
                </motion.div>
            </motion.div>
        </div>
    );
}
