import type { RateLimitInfo } from "../types";

/**
 * Simple in-memory rate limiter
 * In production, use Redis or a similar persistent store
 */

interface RateLimitEntry {
    count: number;
    resetTime: number;
}

// Store: IP -> RateLimitEntry
const rateLimitStore = new Map<string, RateLimitEntry>();

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_REQUESTS_PER_WINDOW = 20; // 20 requests per hour for free tier

/**
 * Check if a client has exceeded rate limit
 * @param identifier - Client identifier (IP address or user ID)
 * @returns Rate limit info
 */
export function checkRateLimit(identifier: string): RateLimitInfo & {
    allowed: boolean;
} {
    const now = Date.now();
    const entry = rateLimitStore.get(identifier);

    // No entry or expired entry
    if (!entry || now > entry.resetTime) {
        const newEntry: RateLimitEntry = {
            count: 1,
            resetTime: now + RATE_LIMIT_WINDOW_MS,
        };
        rateLimitStore.set(identifier, newEntry);

        return {
            allowed: true,
            limit: MAX_REQUESTS_PER_WINDOW,
            remaining: MAX_REQUESTS_PER_WINDOW - 1,
            reset: newEntry.resetTime,
        };
    }

    // Increment count
    entry.count++;
    rateLimitStore.set(identifier, entry);

    const allowed = entry.count <= MAX_REQUESTS_PER_WINDOW;
    const remaining = Math.max(0, MAX_REQUESTS_PER_WINDOW - entry.count);

    return {
        allowed,
        limit: MAX_REQUESTS_PER_WINDOW,
        remaining,
        reset: entry.resetTime,
    };
}

/**
 * Cleanup expired entries (call this periodically)
 */
export function cleanupRateLimitStore(): void {
    const now = Date.now();
    for (const [key, entry] of rateLimitStore.entries()) {
        if (now > entry.resetTime) {
            rateLimitStore.delete(key);
        }
    }
}

/**
 * Get client identifier from request
 * In production, use a more sophisticated method
 */
export function getClientIdentifier(req: Request): string {
    // Try to get real IP from headers (Cloudflare, Vercel, etc.)
    const forwardedFor = req.headers.get("x-forwarded-for");
    if (forwardedFor) {
        return forwardedFor.split(",")[0].trim();
    }

    const realIp = req.headers.get("x-real-ip");
    if (realIp) {
        return realIp;
    }

    // Fallback to a generic identifier
    return "anonymous";
}
