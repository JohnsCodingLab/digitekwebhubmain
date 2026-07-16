"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaCheck, FaSpinner } from "react-icons/fa6";
import { useLeadForm, WHAT_TO_EXPECT, type LeadSource } from "@/src/lib/leads";
import { SOLUTIONS } from "@/src/lib/constants";

interface LeadFormProps {
    source: LeadSource;
    title: string;
    description?: string;
    submitLabel?: string;
    showSubject?: boolean;
    showServiceInterest?: boolean;
    successHeading?: string;
    successBody?: string;
    onSuccess?: () => void;
}

export function LeadForm({
    source,
    title,
    description,
    submitLabel = "Send Message",
    showSubject = false,
    showServiceInterest = false,
    successHeading,
    successBody,
    onSuccess,
}: LeadFormProps) {
    const { state, error, submit } = useLeadForm();
    const expect = WHAT_TO_EXPECT[source];
    const heading = successHeading ?? expect.heading;
    const body = successBody ?? expect.body;
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [subject, setSubject] = useState("");
    const [serviceInterest, setServiceInterest] = useState("");
    const [message, setMessage] = useState("");

    const isSubmitting = state === "submitting";
    const isSuccess = state === "success";

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const success = await submit({
            source,
            name,
            email,
            phone,
            ...(showSubject ? { subject } : {}),
            ...(showServiceInterest ? { serviceInterest } : {}),
            message,
        });
        if (success) onSuccess?.();
    };

    if (isSuccess) {
        return (
            <div className="flex flex-col items-center text-center gap-4 px-8 py-10">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="w-14 h-14 rounded-full bg-emerald-400/15 text-emerald-400 flex items-center justify-center"
                >
                    <FaCheck size={22} />
                </motion.div>
                <h3 className="text-h4 text-[var(--color-text-primary)]">{heading}</h3>
                <p className="text-body-sm text-[var(--color-text-secondary)] max-w-xs">{body}</p>
            </div>
        );
    }

    return (
        <div className="px-8 py-8">
            <h3 className="text-h4 mb-2 text-[var(--color-text-primary)]" id="lead-form-title">
                {title}
            </h3>
            {description && (
                <p className="text-body-sm mb-6 leading-relaxed text-[var(--color-text-secondary)]">
                    {description}
                </p>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isSubmitting}
                    aria-label="Your name"
                    className="form-input px-4 py-3 rounded-[var(--radius-md)] text-body-sm"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                        type="email"
                        required
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isSubmitting}
                        aria-label="Email address"
                        className="form-input px-4 py-3 rounded-[var(--radius-md)] text-body-sm"
                    />
                    <input
                        type="tel"
                        placeholder="Phone (optional)"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        disabled={isSubmitting}
                        aria-label="Phone number"
                        className="form-input px-4 py-3 rounded-[var(--radius-md)] text-body-sm"
                    />
                </div>

                {showSubject && (
                    <input
                        type="text"
                        placeholder="Subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        disabled={isSubmitting}
                        aria-label="Subject"
                        className="form-input px-4 py-3 rounded-[var(--radius-md)] text-body-sm"
                    />
                )}

                {showServiceInterest && (
                    <select
                        value={serviceInterest}
                        onChange={(e) => setServiceInterest(e.target.value)}
                        disabled={isSubmitting}
                        aria-label="Service you're interested in"
                        className="form-input px-4 py-3 rounded-[var(--radius-md)] text-body-sm appearance-none cursor-pointer"
                    >
                        <option value="">What are you interested in? (optional)</option>
                        {SOLUTIONS.map((s) => (
                            <option key={s.slug} value={s.title}>
                                {s.title}
                            </option>
                        ))}
                    </select>
                )}

                <textarea
                    required
                    rows={4}
                    placeholder="Tell us a bit about your project..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    disabled={isSubmitting}
                    aria-label="Your message"
                    className="form-input px-4 py-3 rounded-[var(--radius-md)] text-body-sm resize-none"
                />

                {state === "error" && error && (
                    <p className="text-body-sm text-red-400" role="alert">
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
                            <FaSpinner className="animate-spin" size={14} /> Sending...
                        </>
                    ) : (
                        submitLabel
                    )}
                </button>

                <p className="text-caption text-center mt-1 text-[var(--color-text-tertiary)]">
                    🔒 We never share your details with third parties.
                </p>
            </form>
        </div>
    );
}
