import React from "react";

/**
 * Loading skeleton component
 */
export function Skeleton({ className = "" }: { className?: string }) {
    return (
        <div
            className={`animate-pulse rounded-md bg-muted ${className}`}
            aria-label="Loading..."
        />
    );
}

/**
 * Shimmer loading effect for cards
 */
export function ShimmerCard() {
    return (
        <div className="rounded-lg border border-border bg-background p-6 shadow-sm">
            <div className="flex items-start gap-4">
                {/* Thumbnail skeleton */}
                <Skeleton className="h-24 w-40 flex-shrink-0" />

                {/* Content skeleton */}
                <div className="flex-1 space-y-3">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-4 w-2/3" />
                </div>
            </div>
        </div>
    );
}

/**
 * Loading spinner
 */
export function Spinner({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
    const sizeClasses = {
        sm: "h-4 w-4 border-2",
        md: "h-8 w-8 border-3",
        lg: "h-12 w-12 border-4",
    };

    return (
        <div
            className={`inline-block animate-spin rounded-full border-primary border-t-transparent ${sizeClasses[size]}`}
            role="status"
            aria-label="Loading"
        >
            <span className="sr-only">Loading...</span>
        </div>
    );
}

/**
 * Full page loading overlay
 */
export function LoadingOverlay({ message = "Loading..." }: { message?: string }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-4">
                <Spinner size="lg" />
                <p className="text-lg font-medium text-foreground">{message}</p>
            </div>
        </div>
    );
}
