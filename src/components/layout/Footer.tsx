"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaLinkedin, FaTiktok, FaArrowRight } from "react-icons/fa6";
import { FaCheck, FaSpinner } from "react-icons/fa6";
import { NAV_LINKS, CONTACT_INFO, SOCIAL_LINKS, SITE_CONFIG } from "@/src/lib/constants";
import { useLeadForm } from "@/src/lib/leads";

const socialLinks = [
    { key: "instagram", label: "Instagram", href: SOCIAL_LINKS.instagram.href, icon: <FaInstagram size={16} /> },
    { key: "linkedin", label: "LinkedIn", href: SOCIAL_LINKS.linkedin.href, icon: <FaLinkedin size={16} /> },
    { key: "tiktok", label: "TikTok", href: SOCIAL_LINKS.tiktok.href, icon: <FaTiktok size={16} /> },
];

function NewsletterInline() {
    const { state, error, submit } = useLeadForm();
    const [email, setEmail] = useState("");
    const isSubmitting = state === "submitting";
    const isSuccess = state === "success";

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await submit({ source: "newsletter", email });
    };

    if (isSuccess) {
        return (
            <div className="flex items-center gap-2 text-emerald-400 text-body-sm">
                <FaCheck size={14} /> You&apos;re on the list!
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="flex gap-2">
            <input
                type="email"
                required
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting}
                aria-label="Email address for newsletter"
                className="form-input flex-1 px-3.5 py-2.5 rounded-[var(--radius-sm)] text-body-sm min-w-0"
            />
            <button
                type="submit"
                disabled={isSubmitting}
                className="btn-sweep bg-[var(--color-brand)] text-white px-4 py-2.5 rounded-[var(--radius-sm)] text-sm font-semibold shrink-0 disabled:opacity-60"
            >
                {isSubmitting ? <FaSpinner className="animate-spin" size={14} /> : "Subscribe"}
            </button>
            {state === "error" && error && <p className="sr-only">{error}</p>}
        </form>
    );
}

function FooterCta() {
    return (
        <div className="border-b border-[var(--color-border)]">
            <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
                <h2 className="text-h4 text-[var(--color-text-primary)] max-w-xl">
                    Let&apos;s Build Something That Moves Your Business Forward.
                </h2>
                <Link
                    href={SITE_CONFIG.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sweep bg-[var(--color-brand)] text-white px-6 py-3.5 rounded-[var(--radius-md)] text-sm font-semibold inline-flex items-center gap-2.5 shrink-0"
                >
                    Talk to Our Experts Today
                    <FaArrowRight size={13} />
                </Link>
            </div>
        </div>
    );
}

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer aria-label="Site footer" className="w-full bg-[var(--color-bg)] border-t border-[var(--color-border)]">
            <div
                className="w-full h-px"
                style={{ background: "linear-gradient(to right, transparent, var(--color-brand) 30%, var(--color-brand) 70%, transparent)" }}
                aria-hidden="true"
            />

            <FooterCta />

            <div className="mx-auto max-w-7xl px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
                <div className="flex flex-col gap-5 md:col-span-2 lg:col-span-1">
                    <Link href="/" aria-label="Digitek Hub — home">
                        <Image src="/DigitekLogo.png" alt="Digitek Hub" width={140} height={40} />
                    </Link>
                    <p className="text-body-sm text-[var(--color-text-secondary)] leading-relaxed max-w-xs">
                        {SITE_CONFIG.description}
                    </p>
                    <div className="flex flex-col gap-2 max-w-xs">
                        <span className="text-label text-[var(--color-text-tertiary)]">Get updates</span>
                        <NewsletterInline />
                    </div>
                </div>

                <div className="flex flex-col gap-5">
                    <h3 className="text-label text-[var(--color-text-tertiary)]">Contact</h3>
                    <ul className="flex flex-col gap-3">
                        <li className="text-body-sm text-[var(--color-text-secondary)] leading-relaxed">{CONTACT_INFO.address}</li>
                        <li>
                            <a href={CONTACT_INFO.email.href} className="text-body-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
                                {CONTACT_INFO.email.display}
                            </a>
                        </li>
                        <li>
                            <a href={CONTACT_INFO.phone.href} className="text-body-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
                                {CONTACT_INFO.phone.display}
                            </a>
                        </li>
                    </ul>
                </div>

                <nav aria-label="Footer navigation">
                    <div className="flex flex-col gap-5">
                        <h3 className="text-label text-[var(--color-text-tertiary)]">Links</h3>
                        <ul className="flex flex-col gap-3">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        target={link.external ? "_blank" : undefined}
                                        rel={link.external ? "noopener noreferrer" : undefined}
                                        className="text-body-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </nav>

                <div className="flex flex-col gap-5">
                    <h3 className="text-label text-[var(--color-text-tertiary)]">Follow Us</h3>
                    <ul className="flex flex-col gap-2" role="list" aria-label="Social media links">
                        {socialLinks.map((social) => (
                            <li key={social.key}>
                                <Link
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Digitek Hub on ${social.label}`}
                                    className="inline-flex items-center gap-2.5 text-body-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                                >
                                    <span className="text-[var(--color-text-tertiary)]" aria-hidden="true">
                                        {social.icon}
                                    </span>
                                    {social.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="border-t border-[var(--color-border)]" role="contentinfo">
                <div className="mx-auto max-w-7xl px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-caption text-[var(--color-text-tertiary)]">© {currentYear} Digitek Hub. All rights reserved.</p>
                    <Link
                        href={SITE_CONFIG.networkSiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-caption text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] transition-colors"
                    >
                        Also see Digitek Network ↗
                    </Link>
                </div>
            </div>
        </footer>
    );
}
