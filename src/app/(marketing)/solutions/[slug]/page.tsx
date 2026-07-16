import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaArrowRight, FaCode, FaCloud, FaMicrosoft, FaPalette, FaBullhorn, FaHeadset, FaRobot } from "react-icons/fa6";
import { Section } from "@/src/components/layout/Section";
import { Container } from "@/src/components/layout/Container";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";
import SolutionsGrid from "@/src/components/sections/SolutionsGrid";
import GetQuote from "@/src/components/sections/GetQuote";
import BookingCta from "@/src/components/sections/BookingCta";
import { SOLUTIONS, findSolution, SITE_CONFIG } from "@/src/lib/constants";

const ICONS = {
    code: FaCode,
    cloud: FaCloud,
    microsoft: FaMicrosoft,
    palette: FaPalette,
    bullhorn: FaBullhorn,
    headset: FaHeadset,
    ai: FaRobot,
};

export function generateStaticParams() {
    return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

type SolutionPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: SolutionPageProps): Promise<Metadata> {
    const { slug } = await params;
    const solution = findSolution(slug);
    if (!solution) return {};
    return {
        title: `${solution.title} | Digitek Hub`,
        description: solution.summary,
        alternates: { canonical: `/solutions/${solution.slug}` },
        openGraph: {
            title: `${solution.title} | Digitek Hub`,
            description: solution.summary,
            url: `${SITE_CONFIG.baseUrl}/solutions/${solution.slug}`,
        },
    };
}

export default async function SolutionDetailPage({ params }: SolutionPageProps) {
    const { slug } = await params;
    const solution = findSolution(slug);
    if (!solution) notFound();

    const Icon = ICONS[solution.icon];

    return (
        <div className="max-w-[2000px] mx-auto overflow-x-hidden" style={{ marginTop: "var(--navbar-height)" }}>
            <Section variant="dark" size="sm">
                <Container size="md">
                    <ScrollReveal>
                        <Icon className="text-4xl text-[var(--color-brand)] mb-5" aria-hidden="true" />
                        <h1 className="text-h1 text-[var(--color-text-primary)] mb-5">{solution.title}</h1>
                        <p className="text-body-lg text-[var(--color-text-secondary)] max-w-2xl">{solution.intro}</p>
                    </ScrollReveal>
                </Container>
            </Section>

            <Section variant="light-alt">
                <Container size="md">
                    <div className="flex flex-col gap-10">
                        {solution.sections.map((s, i) => (
                            <ScrollReveal key={s.title} delay={i * 0.05}>
                                <div className="pb-10 border-b border-black/8 last:border-none last:pb-0">
                                    <h3 className="text-h4 text-[var(--color-text-dark)] mb-3 flex items-center gap-2.5">
                                        <FaArrowRight className="text-[var(--color-brand)] text-base shrink-0" aria-hidden="true" />
                                        {s.title}
                                    </h3>
                                    <p className="text-body text-[var(--color-text-dark-muted)] leading-relaxed">{s.body}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </Container>
            </Section>

            <Section variant="dark">
                <Container>
                    <ScrollReveal>
                        <h2 className="text-h3 text-[var(--color-text-primary)] mb-8">Other Ways We Can Help</h2>
                    </ScrollReveal>
                </Container>
                <SolutionsGrid showHeading={false} />
            </Section>

            <GetQuote defaultService={solution.title} />
            <BookingCta />
        </div>
    );
}
