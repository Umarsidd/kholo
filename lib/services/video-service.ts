import type {
    VideoInfo,
    QualityOption,
    DownloadLinkResponse,
    Platform,
} from "../types";

/**
 * Real Instagram Download Service
 * Uses a third-party API to fetch Instagram media
 */

/**
 * Fetch real Instagram video/image information
 */
export async function getVideoInfo(url: string): Promise<VideoInfo> {
    const platform = getPlatformFromURL(url);

    if (platform === "instagram") {
        try {
            // Using Instagram Downloader API
            const response = await fetch(`https://instagram-downloader-download-instagram-videos-stories1.p.rapidapi.com/?url=${encodeURIComponent(url)}`, {
                method: 'GET',
                headers: {
                    'X-RapidAPI-Key': process.env.RAPIDAPI_KEY || 'demo-key',
                    'X-RapidAPI-Host': 'instagram-downloader-download-instagram-videos-stories1.p.rapidapi.com'
                }
            });

            if (!response.ok) {
                throw new Error('Failed to fetch Instagram data');
            }

            const data = await response.json();

            // Parse the response
            const media = data.media || data;
            const qualities: QualityOption[] = [];

            if (media.video) {
                qualities.push({ quality: "HD", format: "mp4", size: undefined });
            }
            if (media.image) {
                qualities.push({ quality: "Original", format: "jpg", size: undefined });
            }

            return {
                url,
                platform,
                title: media.title || media.username || "Instagram Media",
                duration: media.duration || 0,
                thumbnail: media.thumbnail || media.image || media.video,
                availableQualities: qualities.length > 0 ? qualities : [{ quality: "HD", format: "mp4", size: undefined }],
            };
        } catch (error) {
            console.error("Instagram API error:", error);
            // Fallback to simple parsing
            return getFallbackInfo(url, platform);
        }
    }

    // For other platforms, use fallback
    return getFallbackInfo(url, platform);
}

/**
 * Fallback info when API fails
 */
function getFallbackInfo(url: string, platform: Platform): Promise<VideoInfo> {
    return Promise.resolve({
        url,
        platform,
        title: `${platform.charAt(0).toUpperCase() + platform.slice(1)} Media`,
        duration: 60,
        thumbnail: "https://via.placeholder.com/640x360/8B5CF6/FFFFFF?text=Media+Preview",
        availableQualities: getAvailableQualities(platform),
    });
}

/**
 * Get download options for a video
 */
export async function getDownloadOptions(
    url: string
): Promise<QualityOption[]> {
    const info = await getVideoInfo(url);
    return info.availableQualities;
}

/**
 * Generate a download link
 */
export async function generateDownloadLink(
    url: string,
    quality: string,
    confirmRights: boolean
): Promise<DownloadLinkResponse> {
    if (!confirmRights) {
        throw new Error(
            "Please confirm you have rights to download this content."
        );
    }

    const platform = getPlatformFromURL(url);

    if (platform === "instagram") {
        try {
            const response = await fetch(`https://instagram-downloader-download-instagram-videos-stories1.p.rapidapi.com/?url=${encodeURIComponent(url)}`, {
                method: 'GET',
                headers: {
                    'X-RapidAPI-Key': process.env.RAPIDAPI_KEY || 'demo-key',
                    'X-RapidAPI-Host': 'instagram-downloader-download-instagram-videos-stories1.p.rapidapi.com'
                }
            });

            const data = await response.json();
            const media = data.media || data;

            const expiresAt = new Date();
            expiresAt.setHours(expiresAt.getHours() + 1);

            return {
                downloadUrl: media.video || media.image || media.url || url,
                expiresAt: expiresAt.toISOString(),
                quality,
                format: media.video ? "mp4" : "jpg",
            };
        } catch (error) {
            console.error("Download generation error:", error);
            throw new Error("Failed to generate download link. Please try again.");
        }
    }

    // Fallback for unsupported platforms
    throw new Error("This platform is not yet supported for downloading.");
}

/**
 * Helper: Get platform from URL
 */
function getPlatformFromURL(url: string): Platform {
    const urlLower = url.toLowerCase();

    if (urlLower.includes("instagram")) return "instagram";
    if (urlLower.includes("facebook")) return "facebook";
    if (urlLower.includes("terabox")) return "terabox";

    return "other";
}

/**
 * Helper: Get available qualities based on platform
 */
function getAvailableQualities(platform: Platform): QualityOption[] {
    const qualities: Record<Platform, QualityOption[]> = {
        instagram: [
            { quality: "HD", format: "mp4", size: undefined },
            { quality: "SD", format: "mp4", size: undefined },
        ],
        facebook: [
            { quality: "HD", format: "mp4", size: undefined },
            { quality: "SD", format: "mp4", size: undefined },
        ],
        terabox: [
            { quality: "HD", format: "mp4", size: undefined },
        ],
        other: [{ quality: "Standard", format: "mp4", size: undefined }],
    };

    return qualities[platform];
}
