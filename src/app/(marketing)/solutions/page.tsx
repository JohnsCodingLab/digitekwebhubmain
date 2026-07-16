import type { Metadata } from "next";
import { Section } from "@/src/components/layout/Section";
import { Container } from "@/src/components/layout/Container";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";
import SolutionsGrid from "@/src/components/sections/SolutionsGrid";
import WhyChooseUs from "@/src/components/sections/WhyChooseUs";
import Partners from "@/src/components/sections/Partners";
import BookingCta from "@/src/components/sections/BookingCta";
import { PAGE_METADATA } from "@/src/lib/constants";

export const metadata: Metadata = {
    title: PAGE_METADATA.solutions.title,
    description: PAGE_METADATA.solutions.description,
    alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
    return (
        <div className="max-w-[2000px] mx-auto overflow-x-hidden" style={{ marginTop: "var(--navbar-height)" }}>
            <Section variant="dark" size="sm">
                <Container size="md">
                    <ScrollReveal>
                        <div className="text-center">
                            <span className="text-eyebrow mb-3 block">What We Do</span>
                            <h1 className="text-h1 text-[var(--color-text-primary)] mb-4">Our Solutions</h1>
                            <p className="text-body-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
                                From custom software to AI automation, our holistic approach
                                ensures your technology and marketing strategies are fully
                                aligned with your business goals.
                            </p>
                        </div>
                    </ScrollReveal>
                </Container>
            </Section>

            <SolutionsGrid showHeading={false} />
            <WhyChooseUs />
            <Partners />
            <BookingCta />
        </div>
    );
}
