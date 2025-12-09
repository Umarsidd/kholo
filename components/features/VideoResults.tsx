"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { VideoInfo, QualityOption } from "@/lib/types";
import { formatDuration, formatFileSize } from "@/lib/utils/format";
import { getPlatformName, getPlatformIcon } from "@/lib/utils/platform-detector";
import { Spinner } from "../ui/Loading";
import { Download, Check, Sparkles } from "lucide-react";

interface VideoResultsProps {
    videoInfo: VideoInfo;
    onDownload: (quality: string, confirmRights: boolean) => void;
    isDownloading?: boolean;
}

export function VideoResults({
    videoInfo,
    onDownload,
    isDownloading = false,
}: VideoResultsProps) {
    const [selectedQuality, setSelectedQuality] = useState<string>(
        videoInfo.availableQualities[0]?.quality || ""
    );
    const [confirmRights, setConfirmRights] = useState(false);

    const handleDownload = () => {
        if (!confirmRights) {
            alert(
                "Please confirm this is your content."
            );
            return;
        }
        onDownload(selectedQuality, confirmRights);
    };

    const selectedOption = videoInfo.availableQualities.find(
        (q) => q.quality === selectedQuality
    );

    return (
        <div className="w-full animate-slide-in-from-bottom space-y-6 rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 p-8 shadow-2xl backdrop-blur-sm">
            {/* Video Info */}
            <div className="flex flex-col gap-6 md:flex-row">
                {/* Thumbnail */}
                <div className="relative h-48 w-full overflow-hidden rounded-xl border-2 border-primary/30 md:h-32 md:w-48 flex-shrink-0 shadow-lg hover:scale-105 transition-transform">
                    <Image
                        src={videoInfo.thumbnail}
                        alt={videoInfo.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 192px"
                    />
                    <div className="absolute bottom-2 right-2 rounded-lg bg-black/80 backdrop-blur-sm px-3 py-1.5 text-xs font-semibold text-white flex items-center gap-1">
                        <Sparkles className="h-3 w-3" />
                        {formatDuration(videoInfo.duration)}
                    </div>
                </div>

                {/* Metadata */}
                <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-2">
                        <span className="rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-1.5 text-xs font-bold text-white shadow-lg">
                            {getPlatformIcon(videoInfo.platform)}{" "}
                            {getPlatformName(videoInfo.platform).toUpperCase()}
                        </span>
                    </div>
                    <h3 className="text-xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                        {videoInfo.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-medium flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-primary" />
                        Duration: {formatDuration(videoInfo.duration)}
                    </p>
                </div>
            </div>

            {/* Quality Selector */}
            <div className="space-y-3">
                <label
                    htmlFor="quality-select"
                    className="block text-sm font-bold text-foreground flex items-center gap-2"
                >
                    <Download className="h-4 w-4 text-primary" />
                    Select Quality:
                </label>
                <select
                    id="quality-select"
                    value={selectedQuality}
                    onChange={(e) => setSelectedQuality(e.target.value)}
                    className="w-full rounded-xl border-2 border-primary/30 bg-background/50 backdrop-blur-sm px-5 py-3 text-foreground font-semibold focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/20 hover:border-primary/50 transition-all shadow-md"
                >
                    {videoInfo.availableQualities.map((option: QualityOption) => (
                        <option key={option.quality} value={option.quality}>
                            {option.quality} ({option.format})
                            {option.size ? ` - ${formatFileSize(option.size)}` : ""}
                        </option>
                    ))}
                </select>
            </div>

            {/* Rights Confirmation */}
            <div className="flex items-start gap-3 p-4 rounded-xl bg-primary/5 border-2 border-primary/20 hover:bg-primary/10 transition-colors">
                <input
                    type="checkbox"
                    id="confirm-rights"
                    checked={confirmRights}
                    onChange={(e) => setConfirmRights(e.target.checked)}
                    className="mt-1 h-5 w-5 rounded-md border-2 border-primary text-primary focus:ring-4 focus:ring-primary/20 cursor-pointer"
                />
                <label
                    htmlFor="confirm-rights"
                    className="text-sm text-foreground font-medium flex items-center gap-2 cursor-pointer"
                >
                    <Check className="h-4 w-4 text-primary" />
                    I confirm this is my content
                </label>
            </div>

            {/* Download Button */}
            <button
                onClick={handleDownload}
                disabled={isDownloading || !confirmRights}
                className="w-full rounded-xl bg-gradient-to-r from-primary via-secondary to-accent px-8 py-4 font-bold text-white text-lg shadow-2xl transition-all hover:shadow-primary/50 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-3"
            >
                {isDownloading ? (
                    <span className="flex items-center justify-center gap-3">
                        <Spinner size="sm" />
                        Generating Link...
                    </span>
                ) : (
                    <>
                        <Download className="h-6 w-6" />
                        Download {selectedQuality}
                    </>
                )}
            </button>
        </div>
    );
}
