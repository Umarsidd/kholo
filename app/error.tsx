"use client";

import { useEffect } from "react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="flex min-h-[60vh] items-center justify-center px-4">
            <div className="text-center">
                <h1 className="mb-4 text-6xl font-bold text-destructive">500</h1>
                <h2 className="mb-4 text-3xl font-semibold text-foreground">
                    Something Went Wrong
                </h2>
                <p className="mb-8 text-muted-foreground">
                    We encountered an unexpected error. Please try again.
                </p>
                <button
                    onClick={reset}
                    className="inline-block rounded-lg bg-gradient-to-r from-primary to-accent px-6 py-3 font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
                >
                    Try Again
                </button>
            </div>
        </div>
    );
}
