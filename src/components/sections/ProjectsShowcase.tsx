import { Section } from "@/src/components/layout/Section";
import { Container } from "@/src/components/layout/Container";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";
import { TiltCard } from "@/src/components/common/TiltCard";
import { PROJECTS } from "@/src/lib/constants";

export default function ProjectsShowcase() {
    return (
        <Section variant="dark">
            <Container>
                <ScrollReveal>
                    <div className="mb-12">
                        <span className="text-eyebrow mb-2 block">
                            Our Projects
                        </span>
                        <h2 className="text-h2 text-white">
                            Explore Our Recent Work
                        </h2>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {PROJECTS.map((project, i) => (
                        <ScrollReveal
                            key={project.name}
                            direction="tilt"
                            delay={i * 0.06}
                            className={
                                project.span === "wide" ? "sm:col-span-2" : ""
                            }
                        >
                            <TiltCard
                                maxTilt={7}
                                className="rounded-[var(--radius-xl)]"
                            >
                                <div
                                    className="relative h-64 rounded-[var(--radius-xl)] overflow-hidden flex items-end p-6"
                                    style={{ backgroundColor: project.tint }}
                                >
                                    <div
                                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                        style={{
                                            background:
                                                "linear-gradient(to top, rgba(0,0,0,0.55), transparent 60%)",
                                        }}
                                        aria-hidden="true"
                                    />
                                    <div className="relative z-10">
                                        <p className="text-caption text-white/60 uppercase tracking-widest mb-1">
                                            {project.category}
                                        </p>
                                        <h3 className="text-h4 text-white">
                                            {project.name}
                                        </h3>
                                    </div>
                                </div>
                            </TiltCard>
                        </ScrollReveal>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
