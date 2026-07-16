"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    motion,
    useScroll,
    useTransform,
    useReducedMotion,
    AnimatePresence,
} from "framer-motion";
import { HiArrowRight } from "react-icons/hi2";
import { SITE_CONFIG } from "@/src/lib/constants";
import { Button } from "@/src/components/common/Button";
import { staggerContainer, fadeInUp } from "@/src/lib/animations";

// The images that will cycle in the background watermark
const WATERMARK_IMAGES = [
    "/BrandedOfficeImg.png",
    "/LightLogo.png",
    "/DigitekLogo.png",
    "/BrandLogo.png",
];

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const shouldReduceMotion = useReducedMotion();

    // State to track the current watermark image
    const [bgIndex, setBgIndex] = useState(0);

    // Cycle through the watermark images every 6 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setBgIndex((prev) => (prev + 1) % WATERMARK_IMAGES.length);
        }, 6000);
        return () => clearInterval(interval);
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
    const gridY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

    const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
    const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
    const contentOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.15]);
    const contentBlur = useTransform(scrollYProgress, [0, 1], [0, 4]);
    const contentFilter = useTransform(contentBlur, (v) => `blur(${v}px)`);

    return (
        <div
            ref={containerRef}
            className="relative w-full min-h-[720px] flex items-center bg-(--color-bg) overflow-hidden"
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

            {/* Depth layer 3 - Animated Watermark Carousel */}
            <motion.div
                className="absolute inset-y-0 right-0 w-full md:w-3/4 pointer-events-none z-0"
                style={{
                    y: gridY, // Matches the parallax of the grid
                    opacity: 0.08, // Very low opacity for the subtle watermark effect
                    // CSS Mask to seamlessly fade the image out on the left side
                    maskImage:
                        "linear-gradient(to right, transparent 0%, black 60%)",
                    WebkitMaskImage:
                        "linear-gradient(to right, transparent 0%, black 60%)",
                }}
            >
                <AnimatePresence>
                    <motion.div
                        key={bgIndex}
                        initial={{ opacity: 0, scale: 1.05, x: 20 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.95, x: -20 }}
                        transition={{ duration: 2.5, ease: "easeInOut" }}
                        className="absolute inset-0"
                    >
                        <Image
                            src={WATERMARK_IMAGES[bgIndex]}
                            alt="Digitek Hub Background"
                            fill
                            className="object-cover md:object-contain object-right"
                            priority={bgIndex === 0}
                        />
                    </motion.div>
                </AnimatePresence>
            </motion.div>

            {/* Floating 3D accent shapes */}
            {!shouldReduceMotion && (
                <>
                    <motion.div
                        className="absolute top-[18%] right-[8%] w-40 h-40 rounded-[28%] border border-(--color-brand)/2 hidden lg:block"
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
                        className="absolute bottom-[14%] right-[20%] w-24 h-24 rounded-full border border-[color-mix(in_srgb,var(--color-text-primary)_12%,transparent)] hidden lg:block"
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

            {/* Foreground content - pushes back (scales down, fades, softens) as you scroll past. */}
            <motion.div
                className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 py-20"
                style={{
                    y: contentY,
                    scale: contentScale,
                    opacity: contentOpacity,
                    filter: shouldReduceMotion ? undefined : contentFilter,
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
                        className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 border rounded-full backdrop-blur-md"
                        style={{
                            borderColor:
                                "color-mix(in srgb, var(--color-text-primary) 14%, transparent)",
                            background:
                                "color-mix(in srgb, var(--color-text-primary) 5%, transparent)",
                        }}
                    >
                        <span
                            className="w-1.5 h-1.5 rounded-full bg-(--color-brand) shadow-[0_0_6px_var(--color-brand)]"
                            aria-hidden="true"
                        />
                        <span className="text-[11px] font-semibold uppercase tracking-widest text-(--color-text-secondary)">
                            Digital Transformation Partner
                        </span>
                    </motion.div>

                    <motion.h1
                        variants={fadeInUp}
                        className="text-h1 text-(--color-text-primary) mb-5"
                    >
                        Transform Your Business with Technology That{" "}
                        <span className="text-gradient-brand">
                            Delivers Results and Revenue
                        </span>
                    </motion.h1>

                    <motion.p
                        variants={fadeInUp}
                        className="text-body-lg text-(--color-text-secondary) max-w-xl mb-9"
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
                            className="group inline-flex items-center gap-2 px-6 py-4 border font-medium text-sm rounded-md transition-all text-(--color-text-secondary) hover:text-(--color-text-primary)"
                            style={{
                                borderColor:
                                    "color-mix(in srgb, var(--color-text-primary) 15%, transparent)",
                            }}
                        >
                            Book a Strategy Call
                            <HiArrowRight
                                size={16}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Link>
                    </motion.div>
                </motion.div>
            </motion.div>
        </div>
    );
}
