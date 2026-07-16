"use client";

import { Section } from "@/src/components/layout/Section";
import { Container } from "@/src/components/layout/Container";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";
import { TiltCard } from "@/src/components/common/TiltCard";
import { PROCESS_STEPS } from "@/src/lib/constants";

export type ProcessStep = {
    step: string;
    title: string;
    body: string;
};

// Changed from lg: to xl: so the zig-zag only happens when there's enough horizontal space
const offsets = [
    "xl:translate-y-0",
    "xl:translate-y-12",
    "xl:-translate-y-4",
    "xl:translate-y-16",
    "xl:translate-y-4",
];

export default function ProcessSteps() {
    return (
        <Section variant="light-alt">
            <Container>
                {/* Heading */}
                <ScrollReveal>
                    <div className="max-w-3xl mx-auto text-center mb-16">
                        <span className="text-eyebrow block mb-3">
                            Our Process
                        </span>

                        <h2 className="text-h2 text-[var(--color-text-dark)]">
                            How We Work
                        </h2>

                        <p className="mt-5 max-w-2xl mx-auto text-body text-[var(--color-text-dark-muted)]">
                            Our proven workflow ensures every project is
                            strategically planned, expertly built, and
                            continuously optimized for long-term success.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="relative">
                    {/* Timeline (Changed to xl:block) */}
                    <div
                        className="hidden lg:block absolute top-6 left-[10%] right-[10%] h-[2px]"
                        style={{
                            background:
                                "linear-gradient(to right, transparent, var(--color-brand) 50%, transparent)",
                            opacity: 0.25,
                        }}
                        aria-hidden="true"
                    />

                    {/* Adjusted grid breakpoints to md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 and increased gap */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 xl:gap-10">
                        {PROCESS_STEPS.map((item, index) => (
                            <ScrollReveal
                                key={item.step}
                                mode="scrub"
                                direction="up"
                                className={offsets[index]}
                            >
                                {/* Changed mt to xl:mt-28 */}
                                <TiltCard
                                    maxTilt={8}
                                    className="h-full xl:mt-28"
                                >
                                    <div
                                        className="group relative aspect-[1/1.05] min-h-[300px] rounded-3xl border border-black/10 bg-gradient-to-b from-white to-[var(--color-bg-subtle)] overflow-visible transition-all duration-500 hover:-translate-y-3"
                                        style={{
                                            boxShadow:
                                                "0 20px 60px rgba(0,0,0,.08), inset 0 1px 0 rgba(255,255,255,.8)",
                                        }}
                                    >
                                        {/* Timeline Node (Changed to xl:flex) */}
                                        {/* <div className="hidden xl:flex absolute left-1/2 -translate-x-1/2 -top-7 z-30">
                                            <div className="relative">
                                                <div className="absolute inset-0 rounded-full bg-[var(--color-brand)] blur-md opacity-20 scale-[2.2]" />

                                                <div className="relative w-5 h-5 rounded-full bg-[var(--color-brand)] border-4 border-white shadow-lg" />
                                            </div>
                                        </div> */}

                                        {/* Brand Glow */}
                                        {/* <div
                                            className="absolute -right-12 -top-12 w-52 h-52 rounded-full blur-3xl transition-opacity duration-700 group-hover:opacity-10 opacity-0"
                                            style={{
                                                background:
                                                    "var(--color-brand)",
                                            }}
                                        /> */}

                                        {/* Decorative Number */}
                                        {/* <span className="absolute -right-7 -top-7 text-[9rem] font-black leading-none text-black/[0.025] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 select-none">
                                            {item.step}
                                        </span> */}

                                        <div className="relative z-10 flex flex-col h-full p-10">
                                            {/* Step Badge */}
                                            <div className="w-16 h-16 rounded-2xl bg-[var(--color-brand)] text-white font-bold text-xl flex items-center justify-center shadow-lg">
                                                {item.step}
                                            </div>

                                            <div className="mt-8">
                                                <h3 className="text-xl font-bold tracking-tight text-[var(--color-text-dark)]">
                                                    {item.title}
                                                </h3>

                                                <p className="mt-4 text-[15px] leading-7 text-[var(--color-text-dark-muted)]">
                                                    {item.body}
                                                </p>
                                            </div>

                                            {/* <div className="mt-auto pt-8 flex items-center justify-between">
                                                <div className="h-px flex-1 bg-black/5" />

                                                <div className="ml-5 w-11 h-11 rounded-full bg-white shadow-md flex items-center justify-center text-[var(--color-brand)] opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                                                    →
                                                </div>
                                            </div> */}
                                        </div>
                                    </div>
                                </TiltCard>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </Container>
        </Section>
    );
}
