"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Section } from "@/src/components/layout/Section";
import { Container } from "@/src/components/layout/Container";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";
import { TiltCard } from "@/src/components/common/TiltCard";
import { Lightbox } from "@/src/components/common/Lightbox";
import type { GalleryItem } from "@/src/lib/cloudinary";

const CATEGORIES: GalleryItem["category"][] = [
    "Team",
    "Office",
    "Events",
    "Community",
];
type Filter = "All" | GalleryItem["category"];

interface GalleryBrowserProps {
    items: GalleryItem[];
}

export default function GalleryBrowser({ items }: GalleryBrowserProps) {
    const [filter, setFilter] = useState<Filter>("All");
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const filtered = useMemo(
        () =>
            filter === "All"
                ? items
                : items.filter((g) => g.category === filter),
        [items, filter],
    );

    const tabs: Filter[] = ["All", ...CATEGORIES];

    return (
        <Section variant="light-alt">
            <Container>
                <ScrollReveal className="relative z-10">
                    <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                type="button"
                                onClick={() => {
                                    console.log("FILTER CLICKED:", tab);
                                    setFilter(tab);
                                }}
                                className={[
                                    "px-5 py-2 rounded-full text-sm font-medium border transition-colors",
                                    filter === tab
                                        ? "bg-(--color-brand) text-white border-(--color-brand)"
                                        : "bg-white text-(--color-text-dark-muted) border-black/10 hover:border-(--color-brand)/40 hover:text-(--color-brand)",
                                ].join(" ")}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </ScrollReveal>

                {filtered.length === 0 ? (
                    <p className="text-center text-body-sm text-(--color-text-dark-muted) py-16">
                        No images in this category yet.
                    </p>
                ) : (
                    <div
                        className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[180px] sm:auto-rows-[220px] relative z-0"
                        style={{ perspective: 1600 }}
                    >
                        {filtered.map((item, i) => (
                            <ScrollReveal
                                key={item.id}
                                direction="tile"
                                delay={(i % 4) * 0.06}
                                className={[
                                    item.span === "wide" ? "col-span-2" : "",
                                    item.span === "tall" ? "row-span-2" : "",
                                ].join(" ")}
                            >
                                <TiltCard
                                    maxTilt={6}
                                    glare
                                    className="h-full rounded-lg)"
                                >
                                    <button
                                        type="button"
                                        onClick={() => setActiveIndex(i)}
                                        className="relative w-full h-full rounded-lg overflow-hidden border border-black/10 block text-left"
                                        aria-label={`View ${item.title}`}
                                    >
                                        <Image
                                            src={item.imageUrl}
                                            alt={item.title}
                                            fill
                                            unoptimized
                                            className="object-cover"
                                            sizes="(max-width: 768px) 50vw, 25vw"
                                        />
                                        <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/0 to-black/0 flex items-end p-4">
                                            <div>
                                                {/* <p className="text-white text-body-sm font-semibold">
                                                    {item.title}
                                                </p> */}
                                                <p className="text-white/60 text-caption">
                                                    {item.category}
                                                </p>
                                            </div>
                                        </div>
                                    </button>
                                </TiltCard>
                            </ScrollReveal>
                        ))}
                    </div>
                )}
            </Container>

            <Lightbox
                items={filtered}
                activeIndex={activeIndex}
                onClose={() => setActiveIndex(null)}
                onNavigate={setActiveIndex}
            />
        </Section>
    );
}
