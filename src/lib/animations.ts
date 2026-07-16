import type { Variants } from "framer-motion";

export const EASE = {
    enter: [0.22, 1, 0.36, 1] as const,
    exit: [0.4, 0, 1, 1] as const,
};

// Perspective applied inline via transformPerspective so any element
// using these variants gets real depth without needing a perspective
// wrapper on its parent.
const PERSPECTIVE = 1200;

export const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 48, rotateX: -18, transformPerspective: PERSPECTIVE },
    visible: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        transformPerspective: PERSPECTIVE,
        transition: { duration: 0.7, ease: EASE.enter },
    },
};

export const fadeInLeft: Variants = {
    hidden: { opacity: 0, x: -48, rotateY: 22, transformPerspective: PERSPECTIVE },
    visible: {
        opacity: 1,
        x: 0,
        rotateY: 0,
        transformPerspective: PERSPECTIVE,
        transition: { duration: 0.7, ease: EASE.enter },
    },
};

export const fadeInRight: Variants = {
    hidden: { opacity: 0, x: 48, rotateY: -22, transformPerspective: PERSPECTIVE },
    visible: {
        opacity: 1,
        x: 0,
        rotateY: 0,
        transformPerspective: PERSPECTIVE,
        transition: { duration: 0.7, ease: EASE.enter },
    },
};

export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.35 } },
};

// Deep 3D flip — rises up out of the page, rotating around its
// bottom edge, and settles flat. Use for hero cards / feature highlights.
export const flipUp: Variants = {
    hidden: { opacity: 0, y: 80, rotateX: -65, scale: 0.92, transformPerspective: PERSPECTIVE },
    visible: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        scale: 1,
        transformPerspective: PERSPECTIVE,
        transition: { duration: 0.8, ease: EASE.enter },
    },
};

// Cards swing in from an angled depth, like sliding out of a stack.
export const tiltIn: Variants = {
    hidden: {
        opacity: 0,
        y: 36,
        rotateX: 12,
        rotateY: -12,
        scale: 0.94,
        transformPerspective: PERSPECTIVE,
    },
    visible: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        transformPerspective: PERSPECTIVE,
        transition: { duration: 0.7, ease: EASE.enter },
    },
};

export const staggerContainer: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

export const cardReveal: Variants = tiltIn;

export const mobileMenuVariants: Variants = {
    closed: { opacity: 0, height: 0, transition: { duration: 0.25, ease: EASE.exit } },
    open: { opacity: 1, height: "auto", transition: { duration: 0.25, ease: EASE.enter } },
};
