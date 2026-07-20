"use client";

import { useState } from "react";
import { Section } from "@/src/components/layout/Section";
import { Container } from "@/src/components/layout/Container";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";
import { TiltCard } from "@/src/components/common/TiltCard";
import { ProjectModal } from "@/src/components/sections/ProjectModal";
import { PROJECTS, type Project } from "@/src/lib/constants";
import Image from "next/image";

export default function ProjectsShowcase() {
    const [selected, setSelected] = useState<Project | null>(null);
    const [isOpen, setIsOpen] = useState(false);

    const openProject = (project: Project) => {
        setSelected(project);
        setIsOpen(true);
    };
    const closeProject = () => setIsOpen(false);

    return (
        <Section variant="dark">
            <Container>
                <ScrollReveal>
                    <div className="mb-12 text-center max-w-2xl mx-auto">
                        <span className="text-eyebrow mb-2 block">
                            Real Solutions. Real Business Impact.
                        </span>
                        <h2 className="text-h2 text-[var(--color-text-primary)] mb-4">
                            Explore Our Recent Work
                        </h2>
                        <p className="text-body text-[var(--color-text-secondary)]">
                            Every project we deliver is designed around
                            measurable business outcomes. Whether it&apos;s
                            improving customer engagement, automating
                            operations, increasing online visibility, or
                            building scalable platforms, our focus is helping
                            businesses achieve long-term growth.
                        </p>
                    </div>
                </ScrollReveal>

                <div
                    className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                    style={{ perspective: 1600 }}
                >
                    {PROJECTS.map((project, i) => (
                        <ScrollReveal
                            key={project.id}
                            direction="left"
                            delay={i * 0.06}
                            className={
                                project.span === "wide" ? "sm:col-span-2" : ""
                            }
                        >
                            <TiltCard
                                maxTilt={7}
                                className="rounded-[var(--radius-xl)]"
                            >
                                <button
                                    type="button"
                                    onClick={() => openProject(project)}
                                    className="relative w-full h-64 rounded-[var(--radius-xl)] overflow-hidden flex items-end p-6 text-left group"
                                    style={
                                        !project.imageKey
                                            ? { backgroundColor: project.tint }
                                            : undefined
                                    }
                                    aria-haspopup="dialog"
                                >
                                    {/* Background image, when we have one */}
                                    {project.imageKey && (
                                        <Image
                                            src={`/${project.imageKey}`}
                                            alt={project.name}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                            sizes="(max-width: 640px) 100vw, 50vw"
                                        />
                                    )}

                                    {/* Brand-tint color wash over the image, ~30% opacity */}
                                    {project.imageKey && (
                                        <div
                                            className="absolute inset-0"
                                            style={{
                                                backgroundColor: project.tint,
                                                opacity: 0.3,
                                            }}
                                            aria-hidden="true"
                                        />
                                    )}

                                    {/* Bottom gradient for text legibility — always on, deepens on hover */}
                                    <div
                                        className="absolute inset-0 opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                                        style={{
                                            background:
                                                "linear-gradient(to top, rgba(0,0,0,0.75), transparent 65%)",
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
                                        <span className="text-caption text-white/70 mt-1 inline-block opacity-0 group-hover:opacity-100 transition-opacity">
                                            {project.type === "website"
                                                ? "Visit site →"
                                                : "View gallery →"}
                                        </span>
                                    </div>
                                </button>
                            </TiltCard>
                        </ScrollReveal>
                    ))}
                </div>
            </Container>

            <ProjectModal
                project={selected}
                isOpen={isOpen}
                onClose={closeProject}
            />
        </Section>
    );
}
