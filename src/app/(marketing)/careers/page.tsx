import type { Metadata } from "next";
import {
    FaLink,
    FaUsers,
    FaClock,
    FaHandshake,
    FaLightbulb,
    FaRocket,
} from "react-icons/fa6";
import { Section } from "@/src/components/layout/Section";
import { Container } from "@/src/components/layout/Container";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";
import BookingCta from "@/src/components/sections/BookingCta";
import { JOBS, PAGE_METADATA, CONTACT_INFO } from "@/src/lib/constants";

export const metadata: Metadata = {
    title: PAGE_METADATA.careers.title,
    description: PAGE_METADATA.careers.description,
    alternates: { canonical: "/careers" },
};

const VALUES = [
    { icon: FaHandshake, label: "Collaboration" },
    { icon: FaLightbulb, label: "Innovation" },
    { icon: FaRocket, label: "Growth" },
    { icon: FaUsers, label: "Community" },
];

const CULTURE = [
    {
        icon: FaLink,
        title: "Connected",
        body: "We come together wherever we are — across time zones, regions, and screens.",
    },
    {
        icon: FaUsers,
        title: "Inclusive",
        body: "Our team reflects the rich diversity of our world, with equitable access to opportunity for everyone.",
    },
    {
        icon: FaClock,
        title: "Flexible",
        body: "We believe in your freedom to work when and how you work best, to help us all thrive.",
    },
];

export default function CareersPage() {
    const openRoles = JOBS.filter((j) => j.isOpen);

    return (
        <div
            className="max-w-[2000px] mx-auto overflow-x-hidden"
            style={{ marginTop: "var(--navbar-height)" }}
        >
            <Section variant="dark" size="lg">
                <Container size="md">
                    <ScrollReveal>
                        <span className="text-eyebrow mb-3 block">
                            Careers at Digitek Hub
                        </span>
                        <h1 className="text-h1 text-[var(--color-text-primary)] mb-5">
                            Work With Us
                        </h1>
                        <p className="text-body text-[var(--color-text-secondary)] max-w-xl">
                            Explore remote-friendly, flexible opportunities and
                            join our mission to make work life simpler, more
                            pleasant, and more productive.
                        </p>
                    </ScrollReveal>
                </Container>
            </Section>

            <Section variant="light-alt">
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {CULTURE.map((item, i) => (
                            <ScrollReveal key={item.title} delay={i * 0.06}>
                                <item.icon
                                    className="text-2xl text-[var(--color-brand)] mb-4"
                                    aria-hidden="true"
                                />
                                <h3 className="text-h4 text-[var(--color-text-dark)] mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-body-sm text-[var(--color-text-dark-muted)] leading-relaxed">
                                    {item.body}
                                </p>
                            </ScrollReveal>
                        ))}
                    </div>
                </Container>
            </Section>

            <Section variant="dark">
                <Container size="md">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                        <ScrollReveal direction="left">
                            <h2 className="text-h2 text-[var(--color-text-primary)] mb-4">
                                Our Core Values
                            </h2>
                            <p className="text-body text-[var(--color-text-secondary)] leading-relaxed mb-8">
                                These are some of the values we live by as a
                                company. We&apos;re building products we believe
                                in, knowing there is real value in helping
                                people bring more of themselves to their work.
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                {VALUES.map((v) => (
                                    <div
                                        key={v.label}
                                        className="flex items-center gap-3 text-[var(--color-text-primary)]/80"
                                    >
                                        <v.icon
                                            className="text-[var(--color-brand)]"
                                            size={18}
                                            aria-hidden="true"
                                        />
                                        <span className="text-body-sm font-medium">
                                            {v.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </ScrollReveal>
                        <ScrollReveal direction="right">
                            <div
                                className="rounded-[var(--radius-xl)] border p-8"
                                style={{
                                    borderColor: "var(--color-border)",
                                    background:
                                        "color-mix(in srgb, var(--color-text-primary) 3%, transparent)",
                                }}
                            >
                                <h3 className="text-h4 text-[var(--color-text-primary)] mb-3">
                                    Open Roles
                                </h3>
                                {openRoles.length === 0 ? (
                                    <p className="text-body-sm text-[var(--color-text-tertiary)] mb-6">
                                        No open positions right now but
                                        we&apos;re always glad to hear from
                                        great people. Send us your CV and
                                        we&apos;ll reach out when something
                                        opens up.
                                    </p>
                                ) : (
                                    <ul className="flex flex-col gap-3 mb-6">
                                        {openRoles.map((job) => (
                                            <li
                                                key={job.id}
                                                className="text-body-sm text-[var(--color-text-primary)]/80 border-b border-[var(--color-border)] pb-3 last:border-none"
                                            >
                                                <p className="font-semibold">
                                                    {job.title}
                                                </p>
                                                <p className="text-[var(--color-text-tertiary)] text-caption">
                                                    {job.department} ·{" "}
                                                    {job.location} · {job.type}
                                                </p>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                <a
                                    href={CONTACT_INFO.careersEmail.href}
                                    className="btn-sweep bg-[var(--color-brand)] text-white px-5 py-3 rounded-[var(--radius-md)] text-sm font-semibold inline-flex items-center justify-center w-full"
                                >
                                    Send Us Your CV
                                </a>
                            </div>
                        </ScrollReveal>
                    </div>
                </Container>
            </Section>

            <BookingCta />
        </div>
    );
}
