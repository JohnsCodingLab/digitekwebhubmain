"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { HiArrowRight } from "react-icons/hi2";
import { Section } from "@/src/components/layout/Section";
import { Container } from "@/src/components/layout/Container";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";
import { TiltCard } from "@/src/components/common/TiltCard";
import { Lightbox } from "@/src/components/common/Lightbox";
import type { GalleryItem } from "@/src/lib/cloudinary";

interface GalleryProps {
    items: GalleryItem[];
    showHeading?: boolean;
    className?: string;
}

export default function Gallery({
    items,
    showHeading = true,
    className,
}: GalleryProps) {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    if (items.length === 0) return null;

    return (
        <Section variant="dark" className={className}>
            <Container>
                {showHeading && (
                    <ScrollReveal>
                        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
                            <div>
                                <span className="text-eyebrow mb-2 block">
                                    Behind The Scenes
                                </span>
                                <h2 className="text-h2 text-(--color-text-primary)">
                                    Our Team, Our Story
                                </h2>
                            </div>
                            <Link
                                href="/gallery"
                                className="group inline-flex items-center gap-2 text-(--color-brand) font-semibold text-sm shrink-0"
                            >
                                View Full Gallery
                                <HiArrowRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </Link>
                        </div>
                    </ScrollReveal>
                )}

                <div
                    className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[160px] sm:auto-rows-[200px]"
                    style={{ perspective: 1600 }}
                >
                    {items.map((item, i) => (
                        <ScrollReveal
                            key={item.id}
                            direction="tile"
                            delay={(i % 4) * 0.07}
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
                                    className="relative w-full h-full rounded-lg overflow-hidden border border-(--color-border) block text-left"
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
                                    <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/0 to-black/0 flex items-end p-4">
                                        {/* <p className="text-white text-body-sm font-semibold">
                                            {item.title}
                                        </p> */}
                                    </div>
                                </button>
                            </TiltCard>
                        </ScrollReveal>
                    ))}
                </div>
            </Container>

            <Lightbox
                items={items}
                activeIndex={activeIndex}
                onClose={() => setActiveIndex(null)}
                onNavigate={setActiveIndex}
            />
        </Section>
    );
}
