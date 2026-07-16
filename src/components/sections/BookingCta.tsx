import { FaPhone } from "react-icons/fa6";
import Link from "next/link";
import { Section } from "@/src/components/layout/Section";
import { Container } from "@/src/components/layout/Container";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";
import { SITE_CONFIG } from "@/src/lib/constants";

export default function BookingCta() {
    return (
        <Section variant="brand" size="sm">
            <Container size="md">
                <ScrollReveal direction="none">
                    <div className="flex flex-col items-center text-center gap-6">
                        <h2 className="text-h3 text-white max-w-xl">
                            Let&apos;s Build Your Digital Advantage
                        </h2>
                        <Link
                            href={SITE_CONFIG.bookingUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-sweep bg-white text-black px-7 py-3.5 rounded-[var(--radius-md)] text-sm font-semibold inline-flex items-center gap-2.5"
                        >
                            <FaPhone size={14} />
                            Schedule Your Free Strategy Call
                        </Link>
                    </div>
                </ScrollReveal>
            </Container>
        </Section>
    );
}
