"use client";

import { useState, useCallback } from "react";
import type { LeadPayload, LeadSource } from "@/src/app/api/leads/route";

export type { LeadPayload, LeadSource };

export async function submitLead(
    payload: LeadPayload,
): Promise<{ success: boolean; error?: string }> {
    try {
        const response = await fetch("/api/leads", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        const data = await response.json();
        if (!response.ok) {
            return { success: false, error: data.error ?? "Something went wrong. Please try again." };
        }
        return { success: true };
    } catch {
        return {
            success: false,
            error: "Network error. Please check your connection and try again.",
        };
    }
}

export type FormState = "idle" | "submitting" | "success" | "error";

export function useLeadForm() {
    const [state, setState] = useState<FormState>("idle");
    const [error, setError] = useState<string | null>(null);

    const submit = useCallback(async (payload: LeadPayload): Promise<boolean> => {
        setState("submitting");
        setError(null);
        const result = await submitLead(payload);
        if (result.success) {
            setState("success");
            return true;
        }
        setState("error");
        setError(result.error ?? "Something went wrong.");
        return false;
    }, []);

    const reset = useCallback(() => {
        setState("idle");
        setError(null);
    }, []);

    return { state, error, submit, reset };
}

// ─────────────────────────────────────────────
// WHAT_TO_EXPECT — success-state copy per lead
// source, so a contact-form submission doesn't
// read the same as a popup or a quote request.
// ─────────────────────────────────────────────

export const WHAT_TO_EXPECT: Record<LeadSource, { heading: string; body: string }> = {
    "contact-form": {
        heading: "Message received!",
        body: "We usually reply within one business day with next steps.",
    },
    "on-arrive-popup": {
        heading: "Got it — thank you!",
        body: "A strategist will reach out within one business day to discuss your project.",
    },
    "exit-intent-popup": {
        heading: "Thanks — noted!",
        body: "We'll be in touch within one business day. No obligation.",
    },
    newsletter: {
        heading: "You're subscribed!",
        body: "Watch your inbox for product updates, case studies, and tech insights.",
    },
    "booking-cta": {
        heading: "Almost there!",
        body: "Finish booking your slot on the calendar that just opened — see you soon.",
    },
    "get-quote": {
        heading: "Quote request received!",
        body: "A solutions specialist will review your scope and send a tailored proposal within two business days.",
    },
};
