"use client";

import { motion } from "framer-motion";
import { Section } from "@/src/components/layout/Section";
import { Container } from "@/src/components/layout/Container";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";
import { INDUSTRIES } from "@/src/lib/constants";
import { staggerContainerTight, fadeIn } from "@/src/lib/animations";

export default function Industries() {
    return (
        <Section variant="dark" size="sm">
            <Container>
                <ScrollReveal direction="none">
                    <div className="text-center max-w-2xl mx-auto mb-10">
                        <span className="text-eyebrow mb-3 block">Who We Work With</span>
                        <h2 className="text-h2 text-[var(--color-text-primary)]">Industries We Serve</h2>
                    </div>
                </ScrollReveal>

                <motion.div
                    variants={staggerContainerTight}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className="flex flex-wrap items-center justify-center gap-3"
                >
                    {INDUSTRIES.map((industry) => (
                        <motion.span
                            key={industry}
                            variants={fadeIn}
                            whileHover={{ y: -3, borderColor: "var(--color-brand)", color: "var(--color-brand)" }}
                            className="px-5 py-2.5 rounded-full text-sm font-medium border cursor-default transition-colors"
                            style={{
                                borderColor: "var(--color-border)",
                                color: "var(--color-text-secondary)",
                                background: "color-mix(in srgb, var(--color-text-primary) 3%, transparent)",
                            }}
                        >
                            {industry}
                        </motion.span>
                    ))}
                </motion.div>
            </Container>
        </Section>
    );
}
