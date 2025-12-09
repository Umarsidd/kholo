"use client";

import React, { useState } from "react";
import { motion, Variants } from "framer-motion";
import { Check, Video, Shield, UserCheck, Smartphone, Sparkles, Zap } from "lucide-react";
import { UrlInput } from "./UrlInput";
import { VideoResults } from "./VideoResults";
import { DownloadModal } from "./DownloadModal";
import { ShimmerCard } from "../ui/Loading";
import { useToast } from "../ui/Toast";
import type { VideoInfo, DownloadLinkResponse, APIResponse } from "@/lib/types";

export function HeroSection() {
    const [isLoadingInfo, setIsLoadingInfo] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);
    const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
    const [downloadLink, setDownloadLink] = useState<DownloadLinkResponse | null>(null);
    const { addToast } = useToast();

    // ... handlers ...

    const handleUrlSubmit = async (url: string) => {
        setIsLoadingInfo(true);
        setVideoInfo(null);

        try {
            // First, parse the URL
            const parseResponse = await fetch("/api/parse-url", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ url }),
            });

            const parseData: APIResponse = await parseResponse.json();

            if (!parseData.success) {
                addToast(
                    parseData.error?.message || "Failed to parse URL",
                    "error"
                );
                return;
            }

            // Then, fetch video info
            const infoResponse = await fetch("/api/video-info", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ url }),
            });

            const infoData: APIResponse<VideoInfo> = await infoResponse.json();

            if (!infoData.success || !infoData.data) {
                addToast(
                    infoData.error?.message || "Failed to fetch video info",
                    "error"
                );
                return;
            }

            setVideoInfo(infoData.data);
            addToast("Video information loaded successfully!", "success");
        } catch (error) {
            addToast("An unexpected error occurred. Please try again.", "error");
        } finally {
            setIsLoadingInfo(false);
        }
    };

    const handleDownload = async (quality: string, confirmRights: boolean) => {
        if (!videoInfo) return;

        setIsDownloading(true);

        try {
            const response = await fetch("/api/generate-download", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    url: videoInfo.url,
                    quality,
                    confirmRights,
                }),
            });

            const data: APIResponse<DownloadLinkResponse> = await response.json();

            if (!data.success || !data.data) {
                addToast(
                    data.error?.message || "Failed to generate download link",
                    "error"
                );
                return;
            }

            setDownloadLink(data.data);
            addToast("Download link generated successfully!", "success");
        } catch (error) {
            addToast("An unexpected error occurred. Please try again.", "error");
        } finally {
            setIsDownloading(false);
        }
    };

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: "easeOut" },
        },
    };


    return (
        <section className="relative overflow-hidden py-24 sm:py-32">
            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
                    {/* Left: Content */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="space-y-8"
                    >
                        <motion.div variants={itemVariants} className="space-y-4">
                            <div className="inline-flex items-center rounded-full bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 border-2 border-primary/30 px-5 py-2 text-sm font-bold text-primary shadow-lg backdrop-blur-sm">
                                <Sparkles className="mr-2 h-4 w-4 animate-pulse-glow" />
                                Fast & Simple Downloader
                            </div>
                            <h1 className="text-5xl font-black leading-tight md:text-7xl tracking-tight">
                                Download Your{" "}
                                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-pulse-glow">
                                    Instagram Posts
                                </span>{" "}
                                Instantly
                            </h1>
                            <p className="text-lg text-muted-foreground md:text-xl max-w-xl leading-relaxed font-medium">
                                Save your photos and videos from Instagram in seconds. Just paste the link and download!
                            </p>
                        </motion.div>

                        {/* URL Input */}
                        <motion.div
                            variants={itemVariants}
                            className="rounded-2xl border-2 border-primary/30 bg-gradient-to-br from-white/20 via-primary/5 to-secondary/5 p-2 shadow-2xl backdrop-blur-xl dark:from-black/30 hover:scale-[1.02] transition-transform"
                        >
                            <div className="rounded-xl bg-background/80 p-6 backdrop-blur-md shadow-inner">
                                <UrlInput onSubmit={handleUrlSubmit} isLoading={isLoadingInfo} />
                            </div>
                        </motion.div>

                        {/* Trust Badges */}
                        <motion.div variants={itemVariants} className="flex flex-wrap gap-6 text-sm font-bold text-muted-foreground">
                            <div className="flex items-center gap-2 group">
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-green-600 text-white shadow-lg group-hover:scale-110 transition-transform">
                                    <Zap className="h-4 w-4" />
                                </span>
                                <span>Lightning Fast</span>
                            </div>
                            <div className="flex items-center gap-2 group">
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white shadow-lg group-hover:scale-110 transition-transform">
                                    <UserCheck className="h-4 w-4" />
                                </span>
                                <span>No Login Required</span>
                            </div>
                            <div className="flex items-center gap-2 group">
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-purple-400 to-purple-600 text-white shadow-lg group-hover:scale-110 transition-transform">
                                    <Smartphone className="h-4 w-4" />
                                </span>
                                <span>Mobile Friendly</span>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right: Illustration / Results */}
                    <div className="relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                            className="relative z-10"
                        >
                            {isLoadingInfo ? (
                                <ShimmerCard />
                            ) : videoInfo ? (
                                <VideoResults
                                    videoInfo={videoInfo}
                                    onDownload={handleDownload}
                                    isDownloading={isDownloading}
                                />
                            ) : (
                                <div className="group relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-12 text-center shadow-2xl backdrop-blur-xl dark:bg-black/20">
                                    {/* Decorative circles */}
                                    <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-primary/20 blur-3xl transition-all group-hover:bg-primary/30" />
                                    <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-accent/20 blur-3xl transition-all group-hover:bg-accent/30" />

                                    <div className="relative z-10 flex flex-col items-center">
                                        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 shadow-inner">
                                            <Video className="h-10 w-10 text-primary" />
                                        </div>
                                        <h3 className="mb-3 text-2xl font-bold text-foreground">
                                            Ready to Download
                                        </h3>
                                        <p className="text-muted-foreground max-w-sm mx-auto">
                                            Paste a video URL from Instagram, Facebook, or Terabox to see your download options instantly.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </motion.div>

                        {/* Background glow for right column */}
                        <div className="absolute top-1/2 left-1/2 -z-10 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-primary/10 to-accent/10 blur-3xl" />
                    </div>
                </div>
            </div>

            {/* Download Modal */}
            {downloadLink && (
                <DownloadModal
                    downloadLink={downloadLink}
                    onClose={() => setDownloadLink(null)}
                />
            )}
        </section>
    );
}
