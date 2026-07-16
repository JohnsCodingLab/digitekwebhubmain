"use client";

import React, { useRef } from "react";
import {
    motion,
    useReducedMotion,
    useScroll,
    useTransform,
    type Variants,
} from "framer-motion";
import {
    fadeInUp,
    fadeInLeft,
    fadeInRight,
    fadeIn,
    flipUp,
    tiltIn,
    tileFlipUp,
} from "@/src/lib/animations";

type RevealDirection = "up" | "left" | "right" | "none" | "flip" | "tilt" | "tile";

interface ScrollRevealProps {
    children: React.ReactNode;
    direction?: RevealDirection;
    delay?: number;
    className?: string;
    once?: boolean;
    threshold?: number;
    // New prop added to switch between one-time play and scroll-scrubbing
    mode?: "trigger" | "scrub";
}

const directionVariants: Record<RevealDirection, Variants> = {
    up: fadeInUp,
    left: fadeInLeft,
    right: fadeInRight,
    none: fadeIn,
    flip: flipUp,
    tilt: tiltIn,
    tile: tileFlipUp,
};

// "tile" needs its 3D rotation hinged from the bottom edge, like a
// physical tile flipping up into place, rather than rotating around
// its own center like the other directions.
const originClassByDirection: Partial<Record<RevealDirection, string>> = {
    tile: "origin-bottom",
    flip: "origin-bottom",
};

export function ScrollReveal({
    children,
    direction = "up",
    delay = 0,
    className,
    once = true,
    threshold = 0.15,
    mode = "trigger", // Defaults to your original behavior so nothing else breaks
}: ScrollRevealProps) {
    const shouldReduceMotion = useReducedMotion();
    const scrubRef = useRef<HTMLDivElement>(null);

    // --- SCRUB MODE LOGIC (Tied exactly to scroll position) ---
    const { scrollYProgress } = useScroll({
        target: scrubRef,
        offset: ["0 1", "1.2 1"],
    });

    const rotateX = useTransform(
        scrollYProgress,
        [0, 1],
        direction === "up" || direction === "tile" ? [30, 0] : [-30, 0],
    );
    const yScrub = useTransform(scrollYProgress, [0, 1], [100, 0]);
    const opacityScrub = useTransform(scrollYProgress, [0, 1], [0, 1]);
    const scaleScrub = useTransform(scrollYProgress, [0, 1], [0.9, 1]);

    if (shouldReduceMotion) {
        return <div className={className}>{children}</div>;
    }

    if (mode === "scrub") {
        return (
            <div
                ref={scrubRef}
                className={className}
                style={{ perspective: "1200px" }}
            >
                <motion.div
                    style={{
                        rotateX,
                        y: yScrub,
                        opacity: opacityScrub,
                        scale: scaleScrub,
                        transformOrigin: direction === "up" ? "top" : "bottom",
                    }}
                    className="h-full w-full"
                >
                    {children}
                </motion.div>
            </div>
        );
    }

    // --- TRIGGER MODE LOGIC (Your original whileInView behavior) ---
    const variant = directionVariants[direction];
    const finalVariant: Variants =
        delay > 0
            ? {
                  ...variant,
                  visible: {
                      ...(variant.visible as object),
                      transition: {
                          ...((variant.visible as { transition?: object })
                              ?.transition ?? {}),
                          delay,
                      },
                  },
              }
            : variant;

    const originClass = originClassByDirection[direction];

    return (
        <motion.div
            className={[className, originClass].filter(Boolean).join(" ")}
            style={{ perspective: direction === "tile" ? 1400 : undefined }}
            variants={finalVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once, amount: threshold }}
        >
            {children}
        </motion.div>
    );
}
