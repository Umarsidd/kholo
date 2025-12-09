"use client";

import React, { useState } from "react";
import { Search, ArrowRight, AlertCircle, Link as LinkIcon } from "lucide-react";
import { validateURL } from "@/lib/utils/validation";
import {
    detectPlatform,
    getPlatformName,
    getPlatformIcon,
} from "@/lib/utils/platform-detector";
import type { Platform } from "@/lib/types";
import { Spinner } from "../ui/Loading";

interface UrlInputProps {
    onSubmit: (url: string) => void;
    isLoading?: boolean;
}

export function UrlInput({ onSubmit, isLoading = false }: UrlInputProps) {
    const [url, setUrl] = useState("");
    const [error, setError] = useState("");
    const [platform, setPlatform] = useState<Platform | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setUrl(value);
        setError("");

        // Detect platform as user types
        if (value.trim()) {
            const validation = validateURL(value);
            if (validation.isValid) {
                const detected = detectPlatform(validation.sanitized);
                setPlatform(detected);
            } else {
                setPlatform(null);
            }
        } else {
            setPlatform(null);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const validation = validateURL(url);
        if (!validation.isValid) {
            setError(validation.error || "Invalid URL");
            return;
        }

        onSubmit(validation.sanitized);
    };

    return (
        <form onSubmit={handleSubmit} className="w-full space-y-4">
            <div className="relative group">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                    <LinkIcon className="h-5 w-5" />
                </div>
                <input
                    type="text"
                    value={url}
                    onChange={handleChange}
                    placeholder="Paste url here e.g. https://instagram.com/p/..."
                    disabled={isLoading}
                    className="w-full rounded-xl border-2 border-border/50 bg-background/80 pl-11 pr-4 py-4 text-lg text-foreground placeholder:text-muted-foreground/50 backdrop-blur-sm transition-all focus:border-primary focus:bg-background focus:outline-none focus:ring-4 focus:ring-primary/10 disabled:opacity-50"
                    aria-label="Video URL input"
                    aria-invalid={!!error}
                    aria-describedby={error ? "url-error" : undefined}
                />

                {/* Platform Badge */}
                {platform && !error && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <span className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary ring-1 ring-inset ring-primary/20">
                            {getPlatformIcon(platform)} {getPlatformName(platform)}
                        </span>
                    </div>
                )}
            </div>

            {/* Error Message */}
            {error && (
                <div id="url-error" className="flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive" role="alert">
                    <AlertCircle className="h-4 w-4" />
                    <span>{error}</span>
                </div>
            )}

            {/* Submit Button */}
            <button
                type="submit"
                disabled={isLoading || !url.trim()}
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-primary to-accent px-8 py-4 text-lg font-bold text-white shadow-xl transition-all hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
                <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
                {isLoading ? (
                    <>
                        <Spinner size="sm" />
                        <span>Processing...</span>
                    </>
                ) : (
                    <>
                        <span>Prepare Download</span>
                        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </>
                )}
            </button>

            {/* Legal Disclaimer */}
            <p className="text-center text-xs text-muted-foreground/60">
                By clicking "Prepare Download", you agree that you own this content or have permission to download it.
            </p>
        </form>
    );
}

