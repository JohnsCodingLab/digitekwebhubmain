import React from "react";
import { cn } from "@/src/lib/utils";

type ContainerSize = "sm" | "md" | "lg" | "xl" | "full";

interface ContainerProps {
    children: React.ReactNode;
    size?: ContainerSize;
    className?: string;
    as?: React.ElementType;
}

const sizeClasses: Record<ContainerSize, string> = {
    sm: "max-w-3xl",
    md: "max-w-4xl",
    lg: "max-w-6xl",
    xl: "max-w-7xl",
    full: "max-w-none",
};

export function Container({
    children,
    size = "xl",
    className,
    as: Tag = "div",
}: ContainerProps) {
    return React.createElement(
        Tag,
        { className: cn("mx-auto w-full container-pad", sizeClasses[size], className) },
        children,
    );
}
