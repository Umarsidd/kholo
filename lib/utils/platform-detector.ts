import type { Platform } from "../types";

/**
 * Detects the platform from a URL
 * @param url - The URL to analyze
 * @returns The detected platform
 */
export function detectPlatform(url: string): Platform {
    const urlLower = url.toLowerCase();

    if (
        urlLower.includes("instagram.com") ||
        urlLower.includes("instagr.am")
    ) {
        return "instagram";
    }

    if (
        urlLower.includes("facebook.com") ||
        urlLower.includes("fb.com") ||
        urlLower.includes("fb.watch")
    ) {
        return "facebook";
    }

    if (urlLower.includes("terabox.com") || urlLower.includes("1024tera.com")) {
        return "terabox";
    }

    return "other";
}

/**
 * Get a display name for a platform
 */
export function getPlatformName(platform: Platform): string {
    const names: Record<Platform, string> = {
        instagram: "Instagram",
        facebook: "Facebook",
        terabox: "Terabox",
        other: "Unknown",
    };

    return names[platform];
}

/**
 * Get platform icon emoji
 */
export function getPlatformIcon(platform: Platform): string {
    const icons: Record<Platform, string> = {
        instagram: "📷",
        facebook: "👥",
        terabox: "📦",
        other: "🌐",
    };

    return icons[platform];
}

/**
 * Check if a platform is officially supported
 */
export function isPlatformSupported(platform: Platform): boolean {
    return platform !== "other";
}
