import { NextResponse } from "next/server";
import type { APIResponse, ParseURLResponse } from "@/lib/types";
import { validateURL } from "@/lib/utils/validation";
import {
    detectPlatform,
    isPlatformSupported,
} from "@/lib/utils/platform-detector";
import {
    checkRateLimit,
    getClientIdentifier,
} from "@/lib/middleware/rate-limit";

/**
 * POST /api/parse-url
 * 
 * Validates and parses a submitted URL.
 * Returns platform detection and any warnings.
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

        // Detect platform
        const platform = detectPlatform(validation.sanitized);
        const isSupported = isPlatformSupported(platform);

        // Generate warnings
        const warnings: string[] = [];
        if (!isSupported) {
            warnings.push(
                "This platform is not officially supported. Download may not work."
            );
        }
        warnings.push(
            "Ensure you own this content or have explicit permission to download it."
        );

        const data: ParseURLResponse = {
            url: validation.sanitized,
            platform,
            isSupported,
            warnings: warnings.length > 0 ? warnings : undefined,
        };

        return NextResponse.json<APIResponse<ParseURLResponse>>(
            {
                success: true,
                data,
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
        console.error("Error in /api/parse-url:", error);
        return NextResponse.json<APIResponse>(
            {
                success: false,
                error: {
                    code: "INTERNAL_ERROR",
                    message: "An unexpected error occurred.",
                },
            },
            { status: 500 }
        );
    }
}
