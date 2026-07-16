import type { Metadata } from "next";
import { Section } from "@/src/components/layout/Section";
import { Container } from "@/src/components/layout/Container";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";
import BookingCta from "@/src/components/sections/BookingCta";
import GalleryBrowser from "@/src/components/sections/GalleryBrowser";
import { PAGE_METADATA } from "@/src/lib/constants";

export const metadata: Metadata = {
    title: PAGE_METADATA.gallery.title,
    description: PAGE_METADATA.gallery.description,
    alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
    return (
        <div className="max-w-[2000px] mx-auto overflow-x-hidden" style={{ marginTop: "var(--navbar-height)" }}>
            <Section variant="dark" size="sm">
                <Container size="md">
                    <ScrollReveal>
                        <div className="text-center">
                            <span className="text-eyebrow mb-3 block">Gallery</span>
                            <h1 className="text-h1 text-[var(--color-text-primary)] mb-4">
                                A Look Inside Digitek Hub
                            </h1>
                            <p className="text-body-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
                                Our team, our workspace, and the events and milestones
                                along the way — a behind-the-scenes look at the people
                                building your solutions.
                            </p>
                        </div>
                    </ScrollReveal>
                </Container>
            </Section>

            <GalleryBrowser />

            <BookingCta />
        </div>
    );
}
