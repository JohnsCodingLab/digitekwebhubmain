"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaCheck, FaSpinner } from "react-icons/fa6";
import { Section } from "@/src/components/layout/Section";
import { Container } from "@/src/components/layout/Container";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";
import { useLeadForm, WHAT_TO_EXPECT } from "@/src/lib/leads";
import { SOLUTIONS } from "@/src/lib/constants";

const BUDGET_RANGES = [
    "Under N30,000",
    "N30,000 – N70,000",
    "N70,000 – N150,000",
    "N150,000+",
    "Not sure yet",
];
const TIMELINES = ["ASAP", "Within 1 month", "1–3 months", "Just exploring"];

interface GetQuoteProps {
    /** Pre-fill the service dropdown — used when embedded on a solution page */
    defaultService?: string;
}

export default function GetQuote({ defaultService }: GetQuoteProps) {
    const { state, error, submit } = useLeadForm();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [serviceInterest, setServiceInterest] = useState(
        defaultService ?? "",
    );
    const [budgetRange, setBudgetRange] = useState("");
    const [timeline, setTimeline] = useState("");
    const [message, setMessage] = useState("");

    const isSubmitting = state === "submitting";
    const isSuccess = state === "success";
    const expect = WHAT_TO_EXPECT["get-quote"];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await submit({
            source: "get-quote",
            name,
            email,
            phone,
            serviceInterest,
            budgetRange,
            timeline,
            message,
        });
    };

    return (
        <Section variant="dark">
            <Container size="md">
                <ScrollReveal>
                    <div className="text-center mb-10">
                        <span className="text-eyebrow mb-3 block">
                            Get Started
                        </span>
                        <h2 className="text-h2 text-[var(--color-text-primary)] mb-4">
                            Get a Free Project Quote
                        </h2>
                        <p className="text-body text-[var(--color-text-secondary)] max-w-xl mx-auto">
                            Share a few scope details and a solutions specialist
                            will send a tailored proposal no cost, no
                            obligation.
                        </p>
                    </div>
                </ScrollReveal>

                <ScrollReveal>
                    <div
                        className="max-w-xl mx-auto p-8 rounded-[var(--radius-xl)] border"
                        style={{
                            borderColor: "var(--color-border)",
                            background:
                                "color-mix(in srgb, var(--color-text-primary) 3%, transparent)",
                        }}
                    >
                        {isSuccess ? (
                            <div className="flex flex-col items-center text-center gap-4 py-6">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 400,
                                        damping: 20,
                                    }}
                                    className="w-14 h-14 rounded-full bg-emerald-400/15 text-emerald-400 flex items-center justify-center"
                                >
                                    <FaCheck size={22} />
                                </motion.div>
                                <h3 className="text-h4 text-[var(--color-text-primary)]">
                                    {expect.heading}
                                </h3>
                                <p className="text-body-sm text-[var(--color-text-tertiary)] max-w-sm">
                                    {expect.body}
                                </p>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit}
                                className="flex flex-col gap-3"
                            >
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <input
                                        type="text"
                                        required
                                        placeholder="Your name"
                                        value={name}
                                        onChange={(e) =>
                                            setName(e.target.value)
                                        }
                                        disabled={isSubmitting}
                                        aria-label="Your name"
                                        className="form-input px-4 py-3 rounded-[var(--radius-md)] text-body-sm"
                                    />
                                    <input
                                        type="email"
                                        required
                                        placeholder="Email address"
                                        value={email}
                                        onChange={(e) =>
                                            setEmail(e.target.value)
                                        }
                                        disabled={isSubmitting}
                                        aria-label="Email address"
                                        className="form-input px-4 py-3 rounded-[var(--radius-md)] text-body-sm"
                                    />
                                </div>

                                <input
                                    type="tel"
                                    placeholder="Phone (optional)"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    disabled={isSubmitting}
                                    aria-label="Phone number"
                                    className="form-input px-4 py-3 rounded-[var(--radius-md)] text-body-sm"
                                />

                                <select
                                    required
                                    value={serviceInterest}
                                    onChange={(e) =>
                                        setServiceInterest(e.target.value)
                                    }
                                    disabled={isSubmitting}
                                    aria-label="Service you're interested in"
                                    className="form-input px-4 py-3 rounded-[var(--radius-md)] text-body-sm appearance-none cursor-pointer"
                                >
                                    <option value="">What do you need?</option>
                                    {SOLUTIONS.map((s) => (
                                        <option key={s.slug} value={s.title}>
                                            {s.title}
                                        </option>
                                    ))}
                                </select>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <select
                                        value={budgetRange}
                                        onChange={(e) =>
                                            setBudgetRange(e.target.value)
                                        }
                                        disabled={isSubmitting}
                                        aria-label="Budget range"
                                        className="form-input px-4 py-3 rounded-[var(--radius-md)] text-body-sm appearance-none cursor-pointer"
                                    >
                                        <option value="">
                                            Budget range (optional)
                                        </option>
                                        {BUDGET_RANGES.map((b) => (
                                            <option key={b} value={b}>
                                                {b}
                                            </option>
                                        ))}
                                    </select>
                                    <select
                                        value={timeline}
                                        onChange={(e) =>
                                            setTimeline(e.target.value)
                                        }
                                        disabled={isSubmitting}
                                        aria-label="Timeline"
                                        className="form-input px-4 py-3 rounded-[var(--radius-md)] text-body-sm appearance-none cursor-pointer"
                                    >
                                        <option value="">
                                            Timeline (optional)
                                        </option>
                                        {TIMELINES.map((t) => (
                                            <option key={t} value={t}>
                                                {t}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <textarea
                                    required
                                    rows={4}
                                    placeholder="Briefly describe your project..."
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    disabled={isSubmitting}
                                    aria-label="Project description"
                                    className="form-input px-4 py-3 rounded-[var(--radius-md)] text-body-sm resize-none"
                                />

                                {state === "error" && error && (
                                    <p
                                        className="text-body-sm text-red-400"
                                        role="alert"
                                    >
                                        {error}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="btn-sweep bg-[var(--color-brand)] text-white px-5 py-3 rounded-[var(--radius-md)] text-sm font-semibold mt-1 disabled:opacity-60 disabled:pointer-events-none flex items-center justify-center gap-2"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <FaSpinner
                                                className="animate-spin"
                                                size={14}
                                            />{" "}
                                            Submitting...
                                        </>
                                    ) : (
                                        "Request My Free Quote"
                                    )}
                                </button>
                                <p className="text-caption text-[var(--color-text-tertiary)] text-center">
                                    No spam, no obligation. We reply within
                                    30Min.
                                </p>
                            </form>
                        )}
                    </div>
                </ScrollReveal>
            </Container>
        </Section>
    );
}
