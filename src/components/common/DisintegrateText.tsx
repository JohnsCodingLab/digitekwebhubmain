"use client";

import React, { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";

interface DisintegrateTextProps {
    text: string;
    as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
    className?: string;
    particlesPerLetter?: number;
    impactForce?: number;
    particleSize?: number;
    duration?: number;
    reassembleDuration?: number;
}

export function DisintegrateText({
    text,
    as = "span",
    className = "",
    particlesPerLetter = 6,
    impactForce = 80,
    particleSize = 3,
    duration = 0.8,
    reassembleDuration = 1.2,
}: DisintegrateTextProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const lettersRef = useRef<HTMLSpanElement[]>([]);
    const particlesRef = useRef<HTMLDivElement[][]>([]);
    const [isInitialized, setIsInitialized] = useState(false);

    const colorPalette = ["#a30005", "#cc0006", "#ffffff"];

    const words = text.split(" ");

    useEffect(() => {
        if (!containerRef.current) return;

        const totalChars = text.replace(/\s/g, "").length;
        particlesRef.current = Array(totalChars)
            .fill(null)
            .map(() => []);

        lettersRef.current.forEach((letter) => {
            if (letter) gsap.set(letter, { opacity: 1 });
        });

        setIsInitialized(true);

        return () => {
            lettersRef.current.forEach((letter) => {
                if (letter) gsap.killTweensOf(letter);
            });

            particlesRef.current.forEach((particleGroup) => {
                particleGroup.forEach((particle) => {
                    gsap.killTweensOf(particle);
                });
            });
        };
    }, [text]);

    const handleLetterImpact = (index: number, e: React.MouseEvent) => {
        if (!isInitialized || !containerRef.current) return;

        const letter = lettersRef.current[index];
        if (!letter) return;

        const letterRect = letter.getBoundingClientRect();
        const impactX = e.clientX - letterRect.left;
        const impactY = e.clientY - letterRect.top;

        gsap.to(letter, { opacity: 0, duration: 0.1 });
        createParticlesForLetter(index, letterRect, impactX, impactY);
    };

    const handleLetterReassemble = (index: number) => {
        const letter = lettersRef.current[index];
        if (!letter) return;
        gsap.to(letter, { opacity: 1, duration: 0.35, delay: 0.05 });
    };

    const createParticlesForLetter = (
        letterIndex: number,
        letterRect: DOMRect,
        impactX: number,
        impactY: number,
    ) => {
        if (!containerRef.current) return;

        particlesRef.current[letterIndex]?.forEach((particle) => {
            if (particle.parentNode) particle.parentNode.removeChild(particle);
        });
        particlesRef.current[letterIndex] = [];

        const containerRect = containerRef.current.getBoundingClientRect();

        for (let i = 0; i < particlesPerLetter; i++) {
            const particle = document.createElement("div");
            containerRef.current.appendChild(particle);

            const randomColor =
                colorPalette[Math.floor(Math.random() * colorPalette.length)];

            gsap.set(particle, {
                position: "absolute",
                left: letterRect.left - containerRect.left + impactX,
                top: letterRect.top - containerRect.top + impactY,
                width: particleSize,
                height: particleSize,
                borderRadius: "50%",
                backgroundColor: randomColor,
                opacity: 1,
                pointerEvents: "none",
            });

            particlesRef.current[letterIndex].push(particle);

            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * impactForce * (1 + (i % 3) * 0.3);
            const particleDuration = Math.random() * 0.5 + duration;

            gsap.to(particle, {
                x: Math.cos(angle) * distance,
                y: Math.sin(angle) * distance,
                opacity: 0,
                scale: Math.random() * 0.5 + 0.5,
                duration: particleDuration,
                ease: "power2.out",
                onComplete: () => {
                    if (particle.parentNode)
                        particle.parentNode.removeChild(particle);
                    const idx =
                        particlesRef.current[letterIndex]?.indexOf(particle);
                    if (idx !== undefined && idx > -1)
                        particlesRef.current[letterIndex].splice(idx, 1);
                },
            });
        }
    };

    const TagName = as;
    let letterIndexTracker = 0;

    return (
        <span
            ref={containerRef}
            className={`relative inline overflow-visible ${className}`}
        >
            <TagName className="inline">
                {words.map((word, wordIndex) => (
                    <React.Fragment key={`word-${wordIndex}`}>
                        <span className="inline-block">
                            {word.split("").map((char, charIndex) => {
                                const currentLetterIndex = letterIndexTracker++;
                                return (
                                    <span
                                        key={`${char}-${charIndex}-${wordIndex}`}
                                        ref={(el) => {
                                            if (el)
                                                lettersRef.current[
                                                    currentLetterIndex
                                                ] = el;
                                        }}
                                        className="inline-block cursor-pointer relative"
                                        onMouseEnter={(e) =>
                                            handleLetterImpact(
                                                currentLetterIndex,
                                                e,
                                            )
                                        }
                                        onMouseLeave={() =>
                                            handleLetterReassemble(
                                                currentLetterIndex,
                                            )
                                        }
                                        aria-hidden="true"
                                    >
                                        {char}
                                    </span>
                                );
                            })}
                        </span>
                        {wordIndex < words.length - 1 && " "}
                    </React.Fragment>
                ))}
            </TagName>
            <span className="sr-only">{text}</span>
        </span>
    );
}
