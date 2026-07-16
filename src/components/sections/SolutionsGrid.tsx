"use client";

import Link from "next/link";
import {
    FaCode,
    FaCloud,
    FaMicrosoft,
    FaPalette,
    FaBullhorn,
    FaHeadset,
    FaRobot,
} from "react-icons/fa6";
import { HiArrowRight } from "react-icons/hi2";
import { Section } from "@/src/components/layout/Section";
import { Container } from "@/src/components/layout/Container";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";
import { TiltCard } from "@/src/components/common/TiltCard";
import { SOLUTIONS } from "@/src/lib/constants";

const ICONS = {
    code: FaCode,
    cloud: FaCloud,
    microsoft: FaMicrosoft,
    palette: FaPalette,
    bullhorn: FaBullhorn,
    headset: FaHeadset,
    ai: FaRobot,
};

interface SolutionsGridProps {
    limit?: number;
    showHeading?: boolean;
}

export default function SolutionsGrid({
    limit,
    showHeading = true,
}: SolutionsGridProps) {
    const items = limit ? SOLUTIONS.slice(0, limit) : SOLUTIONS;

    return (
        <Section variant="light-alt">
            <Container>
                {showHeading && (
                    <ScrollReveal>
                        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
                            <div>
                                <span className="text-eyebrow mb-2 block">
                                    Our Services
                                </span>
                                <h2 className="text-h2 text-(--color-text-dark)">
                                    How We Help Your Business Grow
                                </h2>
                            </div>
                            <Link
                                href="/solutions"
                                className="group inline-flex items-center gap-2 text-(--color-brand) font-semibold text-sm shrink-0"
                            >
                                View All Solutions
                                <HiArrowRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </Link>
                        </div>
                    </ScrollReveal>
                )}

                {/* Physical-tile grid: each card hinges up from flat
                    (rotateX -90, like it's lying against the floor of
                    the viewport) into place as it enters view, staggered
                    left-to-right/top-to-bottom by its index. */}
                <div
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                    style={{ perspective: 1600 }}
                >
                    {items.map((solution, i) => {
                        const Icon = ICONS[solution.icon as keyof typeof ICONS];
                        return (
                            <ScrollReveal
                                key={solution.slug}
                                direction="tile"
                                delay={(i % 3) * 0.08}
                                className="h-full"
                            >
                                <TiltCard
                                    maxTilt={12}
                                    className="h-full rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
                                >
                                    <Link
                                        href={`/solutions/${solution.slug}`}
                                        className="flex flex-col h-full p-7 rounded-xl border border-black/5 bg-white group"
                                    >
                                        <div className="w-14 h-14 rounded-2xl bg-(--color-bg-subtle) flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-translate-y-2 transition-transform duration-300">
                                            <Icon
                                                className="text-2xl text-(--color-brand)"
                                                aria-hidden="true"
                                            />
                                        </div>
                                        <h3 className="text-h4 text-(--color-text-dark) mb-2.5">
                                            {solution.title}
                                        </h3>
                                        <p className="text-body-sm text-(--color-text-dark-muted) mb-6 flex-1">
                                            {solution.summary}
                                        </p>
                                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-(--color-brand)">
                                            Read More
                                            <HiArrowRight
                                                size={14}
                                                className="transition-transform group-hover:translate-x-1"
                                            />
                                        </span>
                                    </Link>
                                </TiltCard>
                            </ScrollReveal>
                        );
                    })}
                </div>
            </Container>
        </Section>
    );
}
