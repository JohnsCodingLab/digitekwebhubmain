import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";
import { Section } from "@/src/components/layout/Section";
import { Container } from "@/src/components/layout/Container";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";
import Testimonials from "@/src/components/sections/Testimonials";
import Partners from "@/src/components/sections/Partners";
import BookingCta from "@/src/components/sections/BookingCta";
import { PAGE_METADATA, TEAM_MEMBERS } from "@/src/lib/constants";

export const metadata: Metadata = {
    title: PAGE_METADATA.about.title,
    description: PAGE_METADATA.about.description,
    alternates: { canonical: "/about" },
};

const NUMBERS = [
    { value: "100%", label: "Client Satisfaction" },
    { value: "17+", label: "Projects Completed" },
    { value: "20+", label: "Awards Achievement" },
];

export default function AboutPage() {
    return (
        <div
            className="max-w-[2000px] mx-auto overflow-x-hidden"
            style={{ marginTop: "var(--navbar-height)" }}
        >
            <Section variant="dark" size="lg">
                <Container size="lg">
                    <ScrollReveal>
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <span className="text-eyebrow mb-3 block">
                                About Digitek Hub
                            </span>
                            <h1 className="text-h1 text-[var(--color-text-primary)]">
                                Blending technology, creativity, and strategy
                                into one growth partner.
                            </h1>
                        </div>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                        <ScrollReveal direction="left">
                            <div className="relative aspect-[4/3] rounded-[var(--radius-xl)] overflow-hidden border border-[var(--color-border)]">
                                <Image
                                    src="/BrandedOfficeImg.png"
                                    alt="Digitek Hub team"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                            </div>
                        </ScrollReveal>
                        <ScrollReveal direction="right">
                            <p className="text-body text-[var(--color-text-secondary)] leading-relaxed mb-5">
                                Digitek Hub is a digital transformation partner
                                helping African businesses use technology to
                                increase revenue, automate operations, and scale
                                faster. We specialize in custom software
                                development, Microsoft Dynamics 365 CRM
                                integration, AI &amp; business automation, cloud
                                infrastructure setup, and digital marketing
                                built to streamline operations and connect
                                businesses with their audiences.
                            </p>
                            <p className="text-body text-[var(--color-text-secondary)] leading-relaxed mb-8">
                                More than just a service provider, Digitek Hub
                                is your strategic partner for innovation and
                                long-term success. Whether you&apos;re
                                modernizing systems, launching new platforms, or
                                building a digital-first brand, we&apos;re here
                                to help you scale with clarity and confidence.
                            </p>
                            <Link
                                href="/solutions"
                                className="group inline-flex items-center gap-2 text-[var(--color-brand)] font-semibold text-sm"
                            >
                                Our Solutions
                                <HiArrowRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </Link>
                        </ScrollReveal>
                    </div>

                    <ScrollReveal>
                        <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto text-center border-t border-[var(--color-border)] pt-12">
                            {NUMBERS.map((n) => (
                                <div key={n.label}>
                                    <p className="text-4xl md:text-5xl font-extrabold text-[var(--color-text-primary)] mb-2">
                                        {n.value}
                                    </p>
                                    <p className="text-body-sm text-[var(--color-text-tertiary)]">
                                        {n.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>
                </Container>
            </Section>

            <Section variant="light-alt">
                <Container>
                    <ScrollReveal>
                        <div className="text-center mb-14">
                            <span className="text-eyebrow mb-3 block">
                                Our Team
                            </span>
                            <h2 className="text-h2 text-[var(--color-text-dark)]">
                                Meet The People Behind Digitek
                            </h2>
                        </div>
                    </ScrollReveal>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {TEAM_MEMBERS.map((member, i) => (
                            <ScrollReveal key={member.name} delay={i * 0.06}>
                                <a
                                    href={member.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group block rounded-[var(--radius-xl)] border border-black/8 bg-white p-5 text-center hover:border-[var(--color-brand)]/30 hover:shadow-[var(--shadow-lg)] transition-all"
                                >
                                    <div className="relative aspect-[3/3.4] rounded-[var(--radius-md)] overflow-hidden mb-4 bg-[var(--color-bg-subtle)]">
                                        <Image
                                            src={`/${member.imageKey}`}
                                            alt={member.name}
                                            fill
                                            className="object-cover"
                                            sizes="200px"
                                        />
                                    </div>
                                    <h3 className="text-body font-semibold text-[var(--color-text-dark)]">
                                        {member.name}
                                    </h3>
                                    <p className="text-body-sm text-[var(--color-text-dark-muted)]">
                                        {member.role}
                                    </p>
                                </a>
                            </ScrollReveal>
                        ))}
                    </div>
                </Container>
            </Section>

            <Testimonials />
            <Partners />
            <BookingCta />
        </div>
    );
}
