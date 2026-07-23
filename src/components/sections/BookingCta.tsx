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
                    <div className="flex flex-col items-center text-center gap-5">
                        <h2 className="text-h2 text-white max-w-2xl">
                            Ready to Transform Your Business?
                        </h2>
                        <p className="text-body text-white/75 max-w-xl">
                            Technology should help your business grow not slow
                            it down. Whether you need custom software, AI
                            automation, Microsoft Dynamics 365, cloud solutions,
                            or digital marketing, our team is ready to help you
                            achieve measurable results.
                        </p>
                        <Link
                            href={SITE_CONFIG.bookingUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-sweep hover:text-white bg-white text-black px-7 py-3.5 rounded-[var(--radius-md)] text-sm font-semibold inline-flex items-center gap-2.5 mt-2"
                        >
                            <FaPhone size={14} />
                            Book Your Free Strategy Session Today
                        </Link>
                    </div>
                </ScrollReveal>
            </Container>
        </Section>
    );
}
