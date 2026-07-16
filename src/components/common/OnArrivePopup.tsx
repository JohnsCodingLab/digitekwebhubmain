"use client";

import React, { useEffect, useState } from "react";
import { Modal } from "@/src/components/common/Modal";
import { LeadForm } from "@/src/components/common/LeadForm";

const STORAGE_KEY = "digitek_hub_arrive_popup_shown";
const DELAY_MS = 6000;

export function OnArrivePopup() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (sessionStorage.getItem(STORAGE_KEY)) return;
        const timer = setTimeout(() => {
            setIsOpen(true);
            sessionStorage.setItem(STORAGE_KEY, "true");
        }, DELAY_MS);
        return () => clearTimeout(timer);
    }, []);

    const handleClose = () => setIsOpen(false);

    return (
        <Modal isOpen={isOpen} onClose={handleClose} labelledBy="arrive-popup-title">
            <LeadForm
                source="on-arrive-popup"
                title="Free 30-Minute Strategy Call"
                description="Tell us what you're building and we'll come back with a clear, no-pressure plan — usually within one business day."
                submitLabel="Claim My Free Call"
                showServiceInterest
                successHeading="You're booked in spirit!"
                successBody="Our team will reach out shortly to lock in a time that works for you."
                onSuccess={() => setTimeout(handleClose, 4000)}
            />
        </Modal>
    );
}
