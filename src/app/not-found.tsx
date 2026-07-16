import Link from "next/link";
import { Button } from "@/src/components/common/Button";

export default function NotFound() {
    return (
        <div
            className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-[var(--color-bg)]"
            style={{ paddingTop: "var(--navbar-height)" }}
        >
            <span className="text-eyebrow mb-4 block">404</span>
            <h1 className="text-h1 text-[var(--color-text-primary)] mb-4">Page Not Found</h1>
            <p className="text-body text-[var(--color-text-secondary)] max-w-md mb-8">
                The page you&apos;re looking for doesn&apos;t exist or has moved.
            </p>
            <div className="flex gap-4">
                <Button href="/" variant="primary">Back Home</Button>
                <Link href="/contact" className="text-[var(--color-brand)] font-semibold text-sm self-center">
                    Contact Us
                </Link>
            </div>
        </div>
    );
}
