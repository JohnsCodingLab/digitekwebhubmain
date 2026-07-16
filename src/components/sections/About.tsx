import Image from "next/image";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";
import { Section } from "@/src/components/layout/Section";
import { Container } from "@/src/components/layout/Container";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";

export default function About() {
    return (
        <Section
            variant="dark"
            className="relative z-20 shadow-[0_-20px_60px_rgba(0,0,0,0.5)] -mt-12 md:-mt-20 rounded-t-[2.5rem]"
        >
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <ScrollReveal mode="scrub" direction="flip">
                        <div className="relative aspect-[4/3] rounded-[var(--radius-xl)] overflow-hidden border border-[var(--color-border)] shadow-2xl">
                            <Image
                                src="/update2.png"
                                alt="Digitek Hub team at work"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent mix-blend-overlay pointer-events-none" />
                        </div>
                    </ScrollReveal>

                    <ScrollReveal mode="scrub" direction="flip">
                        <span className="text-eyebrow mb-3 block">
                            Who We Are
                        </span>
                        <h2 className="text-h2 text-[var(--color-text-primary)] mb-5">
                            Technology That Solves Business Problems
                        </h2>
                        <div className="text-body text-[var(--color-text-secondary)] mb-8 leading-relaxed flex flex-col gap-4">
                            <p>
                                At Digitekhub, we believe technology should do
                                more than look impressive—it should increase
                                revenue, reduce operating costs, and help
                                businesses grow without unnecessary complexity.
                            </p>
                            <p>
                                We partner with startups, SMEs, and established
                                organizations to design, build, and optimize
                                digital systems that improve operations,
                                automate workflows, strengthen customer
                                relationships, and unlock new opportunities for
                                growth.
                            </p>
                            <p>
                                Whether you&apos;re launching a new product,
                                modernizing outdated processes, or scaling your
                                business, our team combines strategy,
                                technology, and creativity to deliver solutions
                                that create lasting impact.
                            </p>
                        </div>
                        <Link
                            href="/about"
                            className="group inline-flex items-center gap-2 text-[var(--color-brand)] font-semibold text-sm"
                        >
                            More About Us
                            <HiArrowRight
                                size={16}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Link>
                    </ScrollReveal>
                </div>
            </Container>
        </Section>
    );
}
