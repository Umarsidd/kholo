import { NextResponse } from "next/server";
import type { APIResponse, DownloadLinkResponse } from "@/lib/types";
import { validateURL } from "@/lib/utils/validation";
import {
    checkRateLimit,
    getClientIdentifier,
} from "@/lib/middleware/rate-limit";
import { generateDownloadLink } from "@/lib/services/video-service";

/**
 * POST /api/generate-download
 * 
 * Generates a download link for a video.
 * Requires user confirmation of content ownership/rights.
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
        const { url, quality, confirmRights } = body;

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

        if (!quality || typeof quality !== "string") {
            return NextResponse.json<APIResponse>(
                {
                    success: false,
                    error: {
                        code: "INVALID_INPUT",
                        message: "Quality is required and must be a string.",
                    },
                },
                { status: 400 }
            );
        }

        // Check rights confirmation
        if (confirmRights !== true) {
            return NextResponse.json<APIResponse>(
                {
                    success: false,
                    error: {
                        code: "RIGHTS_NOT_CONFIRMED",
                        message:
                            "You must confirm that you own this content or have explicit permission to download it. Downloading copyrighted content without permission is illegal.",
                        details:
                            "Please check the confirmation box to proceed. By doing so, you acknowledge that you are responsible for ensuring you have the legal right to download this content.",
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

        // Generate download link (mock implementation)
        try {
            const downloadLink = await generateDownloadLink(
                validation.sanitized,
                quality,
                confirmRights
            );

            return NextResponse.json<APIResponse<DownloadLinkResponse>>(
                {
                    success: true,
                    data: downloadLink,
                },
                {
                    headers: {
                        "X-RateLimit-Limit": rateLimit.limit.toString(),
                        "X-RateLimit-Remaining": rateLimit.remaining.toString(),
                        "X-RateLimit-Reset": rateLimit.reset.toString(),
                    },
                }
            );
        } catch (serviceError) {
            return NextResponse.json<APIResponse>(
                {
                    success: false,
                    error: {
                        code: "GENERATION_FAILED",
                        message:
                            serviceError instanceof Error
                                ? serviceError.message
                                : "Failed to generate download link.",
                    },
                },
                { status: 400 }
            );
        }
    } catch (error) {
        console.error("Error in /api/generate-download:", error);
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
