import type { Metadata } from "next";
import { LuPhoneCall, LuMail } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { Container } from "@/src/components/layout/Container";
import { Section } from "@/src/components/layout/Section";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";
import { LeadForm } from "@/src/components/common/LeadForm";
import { CONTACT_INFO, PAGE_METADATA } from "@/src/lib/constants";

export const metadata: Metadata = {
    title: PAGE_METADATA.contact.title,
    description: PAGE_METADATA.contact.description,
    alternates: { canonical: "/contact" },
};

const CHANNELS = [
    {
        icon: <LuPhoneCall size={20} />,
        title: "Call Us",
        value: CONTACT_INFO.phone.display,
        href: CONTACT_INFO.phone.href,
        color: "text-emerald-500 bg-emerald-500/10",
    },
    {
        icon: <LuMail size={20} />,
        title: "Email Us",
        value: CONTACT_INFO.email.display,
        href: CONTACT_INFO.email.href,
        color: "text-blue-500 bg-blue-500/10",
    },
    {
        icon: <FaWhatsapp size={20} />,
        title: "WhatsApp",
        value: CONTACT_INFO.whatsapp.display,
        href: CONTACT_INFO.whatsapp.href,
        color: "text-green-500 bg-green-500/10",
    },
];

export default function ContactPage() {
    return (
        <div className="max-w-[2000px] mx-auto overflow-x-hidden" style={{ marginTop: "var(--navbar-height)" }}>
            <Section variant="dark" size="lg">
                <Container size="lg">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
                        <div className="lg:col-span-2 flex flex-col gap-8">
                            <ScrollReveal direction="left">
                                <span className="text-eyebrow mb-3 block">Contact Us</span>
                                <h1 className="text-h1 text-[var(--color-text-primary)] mb-4">Let&apos;s Talk</h1>
                                <p className="text-body text-[var(--color-text-secondary)] leading-relaxed">
                                    Whether you need custom software, a cloud migration, a CRM
                                    rollout, AI automation, or a brand refresh — tell us about it
                                    and a strategist will get back to you within one business day.
                                </p>
                            </ScrollReveal>

                            <ScrollReveal direction="left" delay={0.1}>
                                <div className="flex flex-col gap-3">
                                    {CHANNELS.map((channel) => (
                                        <a
                                            key={channel.title}
                                            href={channel.href}
                                            target={channel.href.startsWith("http") ? "_blank" : undefined}
                                            rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                            className="flex items-center gap-4 p-4 rounded-[var(--radius-lg)] border hover:border-[var(--color-brand)]/40 transition-colors"
                                            style={{
                                                borderColor: "var(--color-border)",
                                                background: "color-mix(in srgb, var(--color-text-primary) 3%, transparent)",
                                            }}
                                        >
                                            <span className={`w-10 h-10 rounded-[var(--radius-md)] flex items-center justify-center shrink-0 ${channel.color}`}>
                                                {channel.icon}
                                            </span>
                                            <div>
                                                <p className="text-caption text-[var(--color-text-tertiary)]">{channel.title}</p>
                                                <p className="text-body-sm font-semibold text-[var(--color-text-primary)]">{channel.value}</p>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </ScrollReveal>

                            <ScrollReveal direction="left" delay={0.2}>
                                <p className="text-body-sm text-[var(--color-text-tertiary)] leading-relaxed border-t border-[var(--color-border)] pt-6">
                                    {CONTACT_INFO.address}
                                </p>
                            </ScrollReveal>
                        </div>

                        <ScrollReveal direction="right" className="lg:col-span-3">
                            <div className="rounded-[var(--radius-2xl)] border border-[var(--color-border)] bg-[var(--color-bg-card)] overflow-hidden">
                                <LeadForm
                                    source="contact-form"
                                    title="Tell us about your project"
                                    description="Fill this in and we'll come back with next steps — no obligation."
                                    submitLabel="Send Message"
                                    showSubject
                                    showServiceInterest
                                    successHeading="Message received!"
                                    successBody="We usually reply within one business day. Talk soon."
                                />
                            </div>
                        </ScrollReveal>
                    </div>
                </Container>
            </Section>

            <Section variant="light-alt" size="sm">
                <Container size="lg">
                    <ScrollReveal>
                        <div className="rounded-[var(--radius-xl)] overflow-hidden border border-black/10 shadow-[var(--shadow-md)]">
                            <iframe
                                src={CONTACT_INFO.mapEmbed}
                                width="100%"
                                height="360"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Digitek Hub Office Location"
                            />
                        </div>
                    </ScrollReveal>
                </Container>
            </Section>
        </div>
    );
}
