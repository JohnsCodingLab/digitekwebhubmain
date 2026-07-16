"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Section } from "@/src/components/layout/Section";
import { Container } from "@/src/components/layout/Container";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";
import { TiltCard } from "@/src/components/common/TiltCard";
import { Lightbox } from "@/src/components/common/Lightbox";
import { GALLERY_CATEGORIES, GALLERY_ITEMS, type GalleryCategory } from "@/src/lib/gallery";

type Filter = "All" | GalleryCategory;

export default function GalleryBrowser() {
    const [filter, setFilter] = useState<Filter>("All");
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const items = useMemo(
        () => (filter === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === filter)),
        [filter],
    );

    const tabs: Filter[] = ["All", ...GALLERY_CATEGORIES];

    return (
        <Section variant="light-alt">
            <Container>
                <ScrollReveal>
                    <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                type="button"
                                onClick={() => setFilter(tab)}
                                className={[
                                    "px-5 py-2 rounded-full text-sm font-medium border transition-colors",
                                    filter === tab
                                        ? "bg-[var(--color-brand)] text-white border-[var(--color-brand)]"
                                        : "bg-white text-[var(--color-text-dark-muted)] border-black/10 hover:border-[var(--color-brand)]/40 hover:text-[var(--color-brand)]",
                                ].join(" ")}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </ScrollReveal>

                <div
                    className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[180px] sm:auto-rows-[220px]"
                    style={{ perspective: 1600 }}
                >
                    {items.map((item, i) => (
                        <ScrollReveal
                            key={item.id}
                            direction="tile"
                            delay={(i % 4) * 0.06}
                            className={[
                                item.span === "wide" ? "col-span-2" : "",
                                item.span === "tall" ? "row-span-2" : "",
                            ].join(" ")}
                        >
                            <TiltCard maxTilt={6} glare className="h-full rounded-[var(--radius-lg)]">
                                <button
                                    type="button"
                                    onClick={() => setActiveIndex(i)}
                                    className="relative w-full h-full rounded-[var(--radius-lg)] overflow-hidden border border-black/10 block text-left"
                                    aria-label={`View ${item.title}`}
                                >
                                    {item.imageKey ? (
                                        <Image src={`/${item.imageKey}.jpg`} alt={item.title} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                                    ) : (
                                        <div className="w-full h-full" style={{ backgroundColor: item.tint }} />
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/0 to-black/0 flex items-end p-4">
                                        <div>
                                            <p className="text-white text-body-sm font-semibold">{item.title}</p>
                                            <p className="text-white/60 text-caption">{item.category}</p>
                                        </div>
                                    </div>
                                </button>
                            </TiltCard>
                        </ScrollReveal>
                    ))}
                </div>

                {items.length === 0 && (
                    <p className="text-center text-body-sm text-[var(--color-text-dark-muted)] py-16">
                        No images in this category yet.
                    </p>
                )}
            </Container>

            <Lightbox items={items} activeIndex={activeIndex} onClose={() => setActiveIndex(null)} onNavigate={setActiveIndex} />
        </Section>
    );
}
