"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FaPlus, FaMinus } from "react-icons/fa6";
import { Section } from "@/src/components/layout/Section";
import { Container } from "@/src/components/layout/Container";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";
import { WHY_CHOOSE_POINTS } from "@/src/lib/constants";

export default function WhyChooseUs() {
    const [active, setActive] = useState<string | null>(WHY_CHOOSE_POINTS[0].title);

    const toggle = (title: string) => setActive((prev) => (prev === title ? null : title));

    return (
        <Section variant="light-alt">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <ScrollReveal direction="left">
                        <div className="relative aspect-[4/5] rounded-[var(--radius-xl)] overflow-hidden border border-black/8">
                            <Image src="/update4.png" alt="The Digitek Hub process" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                        </div>
                    </ScrollReveal>

                    <ScrollReveal direction="right">
                        <h4 className="text-label text-[var(--color-text-dark-muted)] mb-4">Why Choose Us?</h4>
                        <h2 className="text-h2 text-[var(--color-text-dark)] mb-8">The process behind our solutions.</h2>

                        <div className="flex flex-col">
                            {WHY_CHOOSE_POINTS.map((point) => {
                                const isOpen = active === point.title;
                                return (
                                    <div key={point.title} className="border-t border-black/10 last:border-b">
                                        <button
                                            type="button"
                                            onClick={() => toggle(point.title)}
                                            aria-expanded={isOpen}
                                            className="w-full flex justify-between items-center gap-4 py-5 text-left"
                                        >
                                            <span className="text-body font-medium text-[var(--color-text-dark)]">{point.title}</span>
                                            {isOpen ? (
                                                <FaMinus size={16} className="text-[var(--color-brand)] shrink-0" />
                                            ) : (
                                                <FaPlus size={16} className="text-[var(--color-text-dark-muted)] shrink-0" />
                                            )}
                                        </button>
                                        <AnimatePresence initial={false}>
                                            {isOpen && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                                    className="overflow-hidden"
                                                >
                                                    <p className="text-body-sm text-[var(--color-text-dark-muted)] pb-5 leading-relaxed">{point.body}</p>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            })}
                        </div>
                    </ScrollReveal>
                </div>
            </Container>
        </Section>
    );
}
