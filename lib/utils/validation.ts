/**
 * Validates if a string is a valid URL
 */
export function isValidURL(url: string): boolean {
    try {
        const parsed = new URL(url);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
        return false;
    }
}

/**
 * Sanitizes a URL by trimming whitespace and normalizing
 */
export function sanitizeURL(url: string): string {
    return url.trim();
}

/**
 * Validates and sanitizes a URL
 * @param url - The URL to validate
 * @returns Object with validation result and sanitized URL
 */
export function validateURL(url: string): {
    isValid: boolean;
    sanitized: string;
    error?: string;
} {
    const sanitized = sanitizeURL(url);

    if (!sanitized) {
        return {
            isValid: false,
            sanitized,
            error: "URL cannot be empty",
        };
    }

    if (!isValidURL(sanitized)) {
        return {
            isValid: false,
            sanitized,
            error: "Invalid URL format. Please enter a valid URL starting with http:// or https://",
        };
    }

    return {
        isValid: true,
        sanitized,
    };
}

/**
 * Extract domain from URL
 */
export function extractDomain(url: string): string | null {
    try {
        const parsed = new URL(url);
        return parsed.hostname;
    } catch {
        return null;
    }
}
