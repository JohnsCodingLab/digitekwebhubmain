"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { cn } from "@/src/lib/utils";

interface TiltCardProps {
    children: React.ReactNode;
    className?: string;
    /** Max rotation in degrees. Keep small (6-12) for a subtle, premium feel. */
    maxTilt?: number;
    /** Adds a moving light-glare sweep that tracks the cursor. */
    glare?: boolean;
    as?: React.ElementType;
}

/**
 * Wraps any card content in a pointer-reactive 3D tilt. The card leans
 * away from wherever the cursor is, springs back to flat on mouse leave.
 * Pure Framer Motion — no react-three-fiber or extra dependency needed
 * for this kind of "hover depth" effect.
 */
export function TiltCard({ children, className, maxTilt = 10, glare = true, as: Tag = "div" }: TiltCardProps) {
    const ref = useRef<HTMLDivElement>(null);

    const px = useMotionValue(0.5);
    const py = useMotionValue(0.5);

    const springConfig = { stiffness: 300, damping: 28, mass: 0.6 };
    const rotateX = useSpring(useTransform(py, [0, 1], [maxTilt, -maxTilt]), springConfig);
    const rotateY = useSpring(useTransform(px, [0, 1], [-maxTilt, maxTilt]), springConfig);
    const scale = useSpring(1, springConfig);

    const glareX = useTransform(px, [0, 1], ["0%", "100%"]);
    const glareY = useTransform(py, [0, 1], ["0%", "100%"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        px.set((e.clientX - rect.left) / rect.width);
        py.set((e.clientY - rect.top) / rect.height);
    };

    const handleEnter = () => scale.set(1.02);
    const handleLeave = () => {
        px.set(0.5);
        py.set(0.5);
        scale.set(1);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            style={{
                rotateX,
                rotateY,
                scale,
                transformPerspective: 900,
                transformStyle: "preserve-3d",
            }}
            className={cn("group relative", className)}
        >
            {Tag !== "div" ? React.createElement(Tag, null, children) : children}
            {glare && <Glare x={glareX} y={glareY} />}
        </motion.div>
    );
}

function Glare({ x, y }: { x: MotionValue<string>; y: MotionValue<string> }) {
    return (
        <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
                background: useTransform(
                    [x, y],
                    ([latestX, latestY]) =>
                        `radial-gradient(circle at ${latestX} ${latestY}, rgba(255,255,255,0.14), transparent 55%)`,
                ),
            }}
        />
    );
}
