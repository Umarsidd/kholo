import { NextResponse } from "next/server";
import type { APIResponse, VideoInfo } from "@/lib/types";
import { validateURL } from "@/lib/utils/validation";
import { isPlatformSupported, detectPlatform } from "@/lib/utils/platform-detector";
import {
    checkRateLimit,
    getClientIdentifier,
} from "@/lib/middleware/rate-limit";
import { getVideoInfo } from "@/lib/services/video-service";

/**
 * POST /api/video-info
 * 
 * Fetches video metadata for a given URL.
 * Returns mock data in this implementation.
 */
export async function POST(request: Request) {
    try {
        // Rate limiting
        const clientId = getClientIdentifier(request);
        const rateLimit = checkRateLimit(clientId);

        if (!rateLimit.allowed) {
            return NextResponse.json<APIResponse>(
                {
                    success: false,
                    error: {
                        code: "RATE_LIMIT_EXCEEDED",
                        message: "Too many requests. Please try again later.",
                        details: `Rate limit will reset at ${new Date(rateLimit.reset).toLocaleTimeString()}`,
                    },
                },
                {
                    status: 429,
                    headers: {
                        "X-RateLimit-Limit": rateLimit.limit.toString(),
                        "X-RateLimit-Remaining": rateLimit.remaining.toString(),
                        "X-RateLimit-Reset": rateLimit.reset.toString(),
                    },
                }
            );
        }

        // Parse request body
        const body = await request.json();
        const { url } = body;

        if (!url || typeof url !== "string") {
            return NextResponse.json<APIResponse>(
                {
                    success: false,
                    error: {
                        code: "INVALID_INPUT",
                        message: "URL is required and must be a string.",
                    },
                },
                { status: 400 }
            );
        }

        // Validate URL
        const validation = validateURL(url);
        if (!validation.isValid) {
            return NextResponse.json<APIResponse>(
                {
                    success: false,
                    error: {
                        code: "INVALID_URL",
                        message: validation.error || "Invalid URL",
                    },
                },
                { status: 400 }
            );
        }

        // Check if platform is supported
        const platform = detectPlatform(validation.sanitized);
        if (!isPlatformSupported(platform)) {
            return NextResponse.json<APIResponse>(
                {
                    success: false,
                    error: {
                        code: "UNSUPPORTED_PLATFORM",
                        message:
                            "This platform is not supported. We only support Instagram, Facebook, and Terabox.",
                    },
                },
                { status: 400 }
            );
        }

        // Fetch video info (mock implementation)
        const videoInfo = await getVideoInfo(validation.sanitized);

        return NextResponse.json<APIResponse<VideoInfo>>(
            {
                success: true,
                data: videoInfo,
            },
            {
                headers: {
                    "X-RateLimit-Limit": rateLimit.limit.toString(),
                    "X-RateLimit-Remaining": rateLimit.remaining.toString(),
                    "X-RateLimit-Reset": rateLimit.reset.toString(),
                },
            }
        );
    } catch (error) {
        console.error("Error in /api/video-info:", error);
        return NextResponse.json<APIResponse>(
            {
                success: false,
                error: {
                    code: "INTERNAL_ERROR",
                    message: "Failed to fetch video information.",
                },
            },
            { status: 500 }
        );
    }
}
