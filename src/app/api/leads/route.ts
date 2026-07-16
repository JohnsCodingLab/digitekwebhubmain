/**
 * app/api/leads/route.ts
 *
 * Every lead-capture surface on the site (contact form, exit-intent
 * popup, on-arrival popup, newsletter) posts here. One endpoint,
 * one webhook, one place to add rate limiting or new destinations.
 *
 * Required env var:
 *   N8N_WEBHOOK_URL=<your n8n webhook URL>
 * (Same pattern as the Network site — point both at the same n8n
 * instance with different workflows if you want one inbox.)
 */

import { NextRequest, NextResponse } from "next/server";

export type LeadSource =
    | "contact-form"
    | "on-arrive-popup"
    | "exit-intent-popup"
    | "newsletter"
    | "booking-cta"
    | "get-quote";

export interface LeadPayload {
    source: LeadSource;
    name?: string;
    email?: string;
    phone?: string;
    subject?: string;
    message?: string;
    serviceInterest?: string;
    budgetRange?: string;
    timeline?: string;
}

const sourceLabels: Record<LeadSource, string> = {
    "contact-form": "Contact Page Form",
    "on-arrive-popup": "Website Popup (On Arrive)",
    "exit-intent-popup": "Website Popup (Exit Intent)",
    newsletter: "Newsletter Signup",
    "booking-cta": "Book a Consultation CTA",
    "get-quote": "Get a Quote (Project Scope Form)",
};

function validate(body: unknown): { valid: boolean; payload?: LeadPayload; error?: string } {
    if (!body || typeof body !== "object") {
        return { valid: false, error: "Invalid request body" };
    }
    const b = body as Record<string, unknown>;
    const validSources: LeadSource[] = [
        "contact-form",
        "on-arrive-popup",
        "exit-intent-popup",
        "newsletter",
        "booking-cta",
        "get-quote",
    ];
    if (!b.source || !validSources.includes(b.source as LeadSource)) {
        return { valid: false, error: "Invalid or missing source" };
    }
    if (!b.email && !b.phone) {
        return { valid: false, error: "An email or phone number is required" };
    }

    return {
        valid: true,
        payload: {
            source: b.source as LeadSource,
            name: typeof b.name === "string" ? b.name.trim() : undefined,
            email: typeof b.email === "string" ? b.email.trim() : undefined,
            phone: typeof b.phone === "string" ? b.phone.trim() : undefined,
            subject: typeof b.subject === "string" ? b.subject.trim() : undefined,
            message: typeof b.message === "string" ? b.message.trim() : undefined,
            serviceInterest:
                typeof b.serviceInterest === "string" ? b.serviceInterest.trim() : undefined,
            budgetRange: typeof b.budgetRange === "string" ? b.budgetRange.trim() : undefined,
            timeline: typeof b.timeline === "string" ? b.timeline.trim() : undefined,
        },
    };
}

async function notifyWebhook(payload: LeadPayload): Promise<void> {
    const webhookUrl = process.env.N8N_WEBHOOK_URL;
    if (!webhookUrl) {
        console.warn("N8N_WEBHOOK_URL not configured — lead was not forwarded:", payload);
        return;
    }

    const timestamp = new Date().toLocaleString("en-NG", {
        timeZone: "Africa/Lagos",
        dateStyle: "full",
        timeStyle: "short",
    });

    const body: Record<string, unknown> = {
        type: "lead",
        source: payload.source,
        sourceLabel: sourceLabels[payload.source],
        timestamp,
    };
    if (payload.name) body.name = payload.name;
    if (payload.email) body.email = payload.email;
    if (payload.phone) body.phone = payload.phone;
    if (payload.subject) body.subject = payload.subject;
    if (payload.message) body.message = payload.message;
    if (payload.serviceInterest) body.serviceInterest = payload.serviceInterest;
    if (payload.budgetRange) body.budgetRange = payload.budgetRange;
    if (payload.timeline) body.timeline = payload.timeline;

    const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(`Webhook failed: ${res.status} ${text}`);
    }
}

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

function isRateLimited(ip: string): boolean {
    const now = Date.now();
    const record = rateLimitMap.get(ip);
    if (!record || now > record.resetAt) {
        rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
        return false;
    }
    if (record.count >= RATE_LIMIT) return true;
    record.count++;
    return false;
}

export async function POST(request: NextRequest) {
    try {
        const ip =
            request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
            request.headers.get("x-real-ip") ??
            "unknown";

        if (isRateLimited(ip)) {
            return NextResponse.json(
                { error: "Too many requests. Please try again later." },
                { status: 429 },
            );
        }

        let body: unknown;
        try {
            body = await request.json();
        } catch {
            return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
        }

        const { valid, payload, error } = validate(body);
        if (!valid || !payload) {
            return NextResponse.json({ error }, { status: 400 });
        }

        try {
            await notifyWebhook(payload);
        } catch (err) {
            console.error("Webhook notification failed:", err);
        }

        return NextResponse.json({ success: true }, { status: 200 });
    } catch (error) {
        console.error("Lead capture error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function GET() {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
