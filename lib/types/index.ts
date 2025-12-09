/**
 * Supported video platforms
 */
export type Platform = "instagram" | "facebook" | "terabox" | "other";

/**
 * Video metadata returned from the backend
 */
export interface VideoInfo {
    url: string;
    platform: Platform;
    title: string;
    duration: number; // in seconds
    thumbnail: string;
    availableQualities: QualityOption[];
}

/**
 * Video quality/format option
 */
export interface QualityOption {
    quality: string; // e.g., "480p", "720p", "1080p"
    format: string; // e.g., "mp4", "webm"
    size?: number; // file size in bytes (optional)
}

/**
 * Standardized API response envelope
 */
export interface APIResponse<T = unknown> {
    success: boolean;
    data?: T;
    error?: {
        code: string;
        message: string;
        details?: string;
    };
}

/**
 * URL parse response
 */
export interface ParseURLResponse {
    url: string;
    platform: Platform;
    isSupported: boolean;
    warnings?: string[];
}

/**
 * Download link response
 */
export interface DownloadLinkResponse {
    downloadUrl: string;
    expiresAt: string; // ISO 8601 timestamp
    quality: string;
    format: string;
}

/**
 * Rate limit info
 */
export interface RateLimitInfo {
    limit: number;
    remaining: number;
    reset: number; // Unix timestamp
}
