"use client";

import { FaCheck } from "react-icons/fa6";
import { motion } from "framer-motion";
import { Section } from "@/src/components/layout/Section";
import { Container } from "@/src/components/layout/Container";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";
import { WHY_CHOOSE_HOME } from "@/src/lib/constants";
import { staggerContainerTight, tiltIn } from "@/src/lib/animations";

export default function WhyChooseHome() {
    return (
        <Section variant="dark">
            <Container>
                <ScrollReveal>
                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <span className="text-eyebrow mb-3 block">
                            Why Digitek Hub
                        </span>
                        <h2 className="text-h2 text-(--color-text-primary)">
                            Why Businesses Choose Us
                        </h2>
                    </div>
                </ScrollReveal>

                <motion.div
                    variants={staggerContainerTight}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                    style={{ perspective: 1200 }}
                >
                    {WHY_CHOOSE_HOME.map((item) => (
                        <motion.div
                            key={item}
                            variants={tiltIn}
                            className="flex items-start gap-3 rounded-lg border p-5"
                            style={{
                                borderColor: "var(--color-border)",
                                background:
                                    "color-mix(in srgb, var(--color-text-primary) 3%, transparent)",
                            }}
                        >
                            <span className="mt-0.5 w-6 h-6 rounded-full bg-(--color-brand-muted) text-(--color-brand) flex items-center justify-center shrink-0">
                                <FaCheck size={12} />
                            </span>
                            <span className="text-body-sm text-(--color-text-secondary) leading-relaxed">
                                {item}
                            </span>
                        </motion.div>
                    ))}
                </motion.div>
            </Container>
        </Section>
    );
}
