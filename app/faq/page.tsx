"use client";

import { useState } from "react";

export default function FAQPage() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        {
            question: "Is it legal to download videos using ClipSave?",
            answer:
                "ClipSave is designed to be used legally and ethically. You may only download videos that you own or for which you have explicit permission from the copyright holder. Downloading copyrighted content without permission violates platform terms of service and copyright law. We require users to confirm they have the right to download content before generating download links.",
        },
        {
            question: "Which platforms are supported?",
            answer:
                "Currently, we support Instagram, Facebook, and Terabox. We only support platforms where downloading user-owned content is permitted within their terms of service. We continuously evaluate new platforms for potential support.",
        },
        {
            question: "Do I need to create an account?",
            answer:
                "No account is required for basic usage. Simply paste your video URL and download. However, Pro and Agency plans require an account for access to premium features.",
        },
        {
            question: "What video qualities are available?",
            answer:
                "Available qualities vary by platform and video. Common options include 480p, 720p, and 1080p. Pro and Agency users can access higher quality options including 4K where available.",
        },
        {
            question: "How long are download links valid?",
            answer:
                "Download links expire after 1 hour for security and compliance reasons. If your link expires, simply generate a new one.",
        },
        {
            question: "Can I download videos from private accounts?",
            answer:
                "You can only download videos that you have access to view. If you own a video on a private account, you can download it. However, you cannot download content from other users' private accounts.",
        },
        {
            question: "What if I violate copyright or platform terms?",
            answer:
                "Users are solely responsible for ensuring they have the right to download content. ClipSave is not liable for misuse of the service. Violation of copyright law or platform terms of service may result in legal action by the copyright holder or platform.",
        },
        {
            question: "Is my data secure?",
            answer:
                "Yes. We do not store your videos or personal information. Video processing happens in real-time, and links are temporary. We use industry-standard encryption for all data transmission.",
        },
    ];

    return (
        <div className="py-16">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="mb-12 text-center">
                    <h1 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">
                        Frequently Asked Questions
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        Everything you need to know about ClipSave
                    </p>
                </div>

                {/* FAQ Accordion */}
                <div className="mx-auto max-w-3xl space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="rounded-lg border border-border bg-card shadow-sm"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-muted/50"
                            >
                                <span className="text-lg font-semibold text-foreground">
                                    {faq.question}
                                </span>
                                <span
                                    className={`text-2xl text-primary transition-transform ${openIndex === index ? "rotate-180" : ""
                                        }`}
                                >
                                    ▼
                                </span>
                            </button>

                            {openIndex === index && (
                                <div className="border-t border-border px-6 py-4">
                                    <p className="text-muted-foreground">{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Contact CTA */}
                <div className="mt-12 text-center">
                    <p className="mb-4 text-muted-foreground">
                        Still have questions?
                    </p>
                    <a
                        href="mailto:support@clipsave.example"
                        className="inline-block rounded-lg border border-primary px-6 py-3 font-semibold text-primary transition-all hover:bg-primary hover:text-white"
                    >
                        Contact Support
                    </a>
                </div>
            </div>
        </div>
    );
}
