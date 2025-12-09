"use client";

import React, { useState, useEffect } from "react";
import type { DownloadLinkResponse } from "@/lib/types";
import { getRelativeTime } from "@/lib/utils/format";
import { Download, Copy, Check, X, Clock, FileVideo, Sparkles } from "lucide-react";

interface DownloadModalProps {
    downloadLink: DownloadLinkResponse;
    onClose: () => void;
}

export function DownloadModal({ downloadLink, onClose }: DownloadModalProps) {
    const [copied, setCopied] = useState(false);

    // Close on escape key
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleEscape);
        return () => window.removeEventListener("keydown", handleEscape);
    }, [onClose]);

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(downloadLink.downloadUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            alert("Failed to copy link");
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
        >
            <div
                className="w-full max-w-lg animate-slide-in-from-bottom rounded-2xl border-2 border-primary/30 bg-gradient-to-br from-background via-background to-primary/10 p-8 shadow-2xl m-4 backdrop-blur-xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg">
                            <Check className="h-6 w-6 text-white" />
                        </div>
                        <h2 id="modal-title" className="text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                            Ready to Download!
                        </h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all"
                        aria-label="Close modal"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Download Link */}
                <div className="mb-6 space-y-3">
                    <label className="block text-sm font-bold text-foreground flex items-center gap-2">
                        <Download className="h-4 w-4 text-primary" />
                        Your Download Link:
                    </label>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={downloadLink.downloadUrl}
                            readOnly
                            className="flex-1 rounded-xl border-2 border-primary/30 bg-muted/50 backdrop-blur-sm px-4 py-3 text-sm text-foreground font-medium shadow-inner"
                        />
                        <button
                            onClick={copyToClipboard}
                            className="rounded-xl bg-gradient-to-r from-secondary to-accent px-5 py-3 text-sm font-bold text-white hover:shadow-lg transition-all flex items-center gap-2 hover:scale-105 active:scale-95"
                        >
                            {copied ? (
                                <>
                                    <Check className="h-4 w-4" />
                                    Copied!
                                </>
                            ) : (
                                <>
                                    <Copy className="h-4 w-4" />
                                    Copy
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {/* Info */}
                <div className="mb-6 space-y-3 rounded-xl bg-muted/30 p-4 border border-primary/20">
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground font-medium flex items-center gap-2">
                            <Sparkles className="h-4 w-4 text-primary" />
                            Quality:
                        </span>
                        <span className="font-bold text-foreground text-lg">
                            {downloadLink.quality}
                        </span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground font-medium flex items-center gap-2">
                            <FileVideo className="h-4 w-4 text-secondary" />
                            Format:
                        </span>
                        <span className="font-bold text-foreground text-lg uppercase">
                            {downloadLink.format}
                        </span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground font-medium flex items-center gap-2">
                            <Clock className="h-4 w-4 text-accent" />
                            Expires:
                        </span>
                        <span className="font-bold text-foreground text-lg">
                            {getRelativeTime(downloadLink.expiresAt)}
                        </span>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                    <a
                        href={downloadLink.downloadUrl}
                        download
                        className="flex-1 rounded-xl bg-gradient-to-r from-primary via-secondary to-accent px-8 py-4 text-center font-bold text-white text-lg shadow-2xl transition-all hover:shadow-primary/50 hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
                    >
                        <Download className="h-6 w-6" />
                        Download Now
                    </a>
                    <button
                        onClick={onClose}
                        className="rounded-xl border-2 border-border bg-secondary/50 px-6 py-4 font-bold text-foreground hover:bg-muted transition-all hover:scale-105 active:scale-95"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
