"use client";

import React from "react";
import { FaQuoteRight, FaStar, FaRegStar } from "react-icons/fa6";
import { Section } from "@/src/components/layout/Section";
import { Container } from "@/src/components/layout/Container";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";
import { TiltCard } from "@/src/components/common/TiltCard";
import { TESTIMONIALS } from "@/src/lib/constants";

export default function Testimonials() {
    return (
        <Section variant="dark">
            <Container size="lg">
                <ScrollReveal>
                    <div className="text-center mb-14">
                        <span className="text-eyebrow mb-3 block">Testimonials</span>
                        <h2 className="text-h2 text-white">Trusted By Our Clients</h2>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {TESTIMONIALS.map((t, i) => (
                        <ScrollReveal key={t.author} direction="tilt" delay={i * 0.06}>
                            <TiltCard maxTilt={6} className="h-full rounded-[var(--radius-xl)]">
                                <div className="relative h-full p-7 rounded-[var(--radius-xl)] border border-white/10 bg-white/[0.03] backdrop-blur-sm">
                                    <FaQuoteRight className="absolute top-6 right-6 text-[var(--color-brand)] text-xl opacity-70" aria-hidden="true" />
                                    <span className="text-label text-[var(--color-brand)] block mb-3">{t.solution}</span>
                                    <p className="text-body text-white/75 leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
                                    <p className="text-body-sm font-medium text-white/90 mb-3">{t.author}</p>
                                    <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                                        {Array.from({ length: 5 }).map((_, idx) =>
                                            idx < t.rating ? (
                                                <FaStar key={idx} size={13} className="text-yellow-400" aria-hidden="true" />
                                            ) : (
                                                <FaRegStar key={idx} size={13} className="text-white/20" aria-hidden="true" />
                                            ),
                                        )}
                                    </div>
                                </div>
                            </TiltCard>
                        </ScrollReveal>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
