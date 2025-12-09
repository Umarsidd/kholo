/**
 * Format seconds into MM:SS or HH:MM:SS
 */
export function formatDuration(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    if (hours > 0) {
        return `${hours}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }

    return `${minutes}:${secs.toString().padStart(2, "0")}`;
}

/**
 * Format file size in bytes to human-readable format
 */
export function formatFileSize(bytes: number): string {
    const units = ["B", "KB", "MB", "GB"];
    let size = bytes;
    let unitIndex = 0;

    while (size >= 1024 && unitIndex < units.length - 1) {
        size /= 1024;
        unitIndex++;
    }

    return `${size.toFixed(1)} ${units[unitIndex]}`;
}

/**
 * Get relative time from now (e.g., "in 5 minutes")
 */
export function getRelativeTime(timestamp: string): string {
    const now = new Date();
    const target = new Date(timestamp);
    const diffMs = target.getTime() - now.getTime();

    if (diffMs < 0) {
        return "expired";
    }

    const diffMinutes = Math.floor(diffMs / 60000);
    if (diffMinutes < 60) {
        return `in ${diffMinutes} ${diffMinutes === 1 ? "minute" : "minutes"}`;
    }

    const diffHours = Math.floor(diffMinutes / 60);
    return `in ${diffHours} ${diffHours === 1 ? "hour" : "hours"}`;
}

/**
 * Utility for conditional class names
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
    return classes.filter(Boolean).join(" ");
}
