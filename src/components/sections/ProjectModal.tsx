"use client";

import Image from "next/image";
import Link from "next/link";
import { FaArrowUpRightFromSquare, FaImages } from "react-icons/fa6";
import { Modal } from "@/src/components/common/Modal";
import type { Project } from "@/src/lib/constants";

interface ProjectModalProps {
    project: Project | null;
    isOpen: boolean;
    onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
    if (!project) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            labelledBy="project-modal-title"
            maxWidth="760px"
        >
            <div className="p-1">
                <div
                    className="relative w-full aspect-[16/9] rounded-t-[var(--radius-xl)] overflow-hidden flex items-end p-8"
                    style={
                        !project.imageKey
                            ? { backgroundColor: project.tint }
                            : undefined
                    }
                >
                    {/* Background image, when we have one */}
                    {project.imageKey && (
                        <Image
                            src={`/${project.imageKey}`}
                            alt={project.name}
                            fill
                            className="object-cover"
                            sizes="760px"
                        />
                    )}
                    

                    {/* Bottom gradient for text legibility */}
                    <div
                        className="absolute inset-0"
                        style={{
                            background:
                                "linear-gradient(to top, rgba(0,0,0,0.75), transparent 60%)",
                        }}
                        aria-hidden="true"
                    />

                    <div className="relative z-10">
                        <p className="text-caption text-white/60 uppercase tracking-widest mb-1">
                            {project.category}
                        </p>
                        <h2
                            id="project-modal-title"
                            className="text-h3 text-white font-semibold"
                        >
                            {project.name}
                        </h2>
                    </div>
                </div>

                <div className="p-7">
                    <p className="text-body text-[var(--color-text-secondary)] leading-relaxed mb-6">
                        {project.summary}
                    </p>

                    {project.type === "website" && (
                        <div className="flex flex-col gap-4">
                            <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] p-4 flex items-center gap-3 bg-[color-mix(in_srgb,var(--color-text-primary)_3%,transparent)]">
                                <FaArrowUpRightFromSquare
                                    className="text-[var(--color-brand)] shrink-0"
                                    size={16}
                                />
                                <p className="text-body-sm text-[var(--color-text-secondary)]">
                                    This is a live website project — visit it to
                                    see the full experience.
                                </p>
                            </div>
                            {project.url ? (
                                <Link
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-sweep bg-[var(--color-brand)] text-white px-6 py-3.5 rounded-[var(--radius-md)] text-sm font-semibold inline-flex items-center justify-center gap-2.5"
                                >
                                    Visit Live Website
                                    <FaArrowUpRightFromSquare size={13} />
                                </Link>
                            ) : (
                                <p className="text-body-sm text-[var(--color-text-tertiary)]">
                                    Live link coming soon.
                                </p>
                            )}
                        </div>
                    )}

                    {project.type === "branding" && (
                        <div>
                            <h3 className="text-label text-[var(--color-text-tertiary)] mb-4 flex items-center gap-2">
                                <FaImages size={13} /> Brand Gallery
                            </h3>
                            {project.gallery && project.gallery.length > 0 ? (
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {project.gallery.map((imageKey) => (
                                        <div
                                            key={imageKey}
                                            className="relative aspect-square rounded-[var(--radius-md)] overflow-hidden border border-[var(--color-border)]"
                                        >
                                            <Image
                                                src={`/${imageKey}`}
                                                alt={`${project.name} gallery image`}
                                                fill
                                                className="object-cover"
                                                sizes="200px"
                                            />
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div
                                    className="grid grid-cols-3 gap-3"
                                    aria-label="Gallery images coming soon"
                                >
                                    {[0, 1, 2].map((i) => (
                                        <div
                                            key={i}
                                            className="aspect-square rounded-[var(--radius-md)] border border-[var(--color-border)] flex items-center justify-center"
                                            style={{
                                                backgroundColor: `${project.tint}22`,
                                            }}
                                        >
                                            <FaImages
                                                className="text-[var(--color-text-tertiary)]"
                                                size={20}
                                            />
                                        </div>
                                    ))}
                                </div>
                            )}
                            <p className="text-caption text-[var(--color-text-tertiary)] mt-3">
                                Full brand gallery coming soon.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </Modal>
    );
}
