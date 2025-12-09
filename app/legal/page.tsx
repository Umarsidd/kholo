export default function LegalPage() {
    return (
        <div className="py-16">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="mb-12 text-center">
                    <h1 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">
                        Legal Information
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        Terms of Use, Copyright Policy, and Privacy
                    </p>
                </div>

                {/* Content */}
                <div className="mx-auto max-w-4xl space-y-12">
                    {/* Terms of Use */}
                    <section id="terms">
                        <h2 className="mb-4 text-3xl font-bold text-foreground">
                            Terms of Use
                        </h2>
                        <div className="space-y-4 text-muted-foreground">
                            <p>
                                By using ClipSave, you agree to the following terms and
                                conditions:
                            </p>

                            <h3 className="text-xl font-semibold text-foreground">
                                1. Acceptable Use
                            </h3>
                            <p>
                                You may only use ClipSave to download videos that you own or for
                                which you have explicit permission from the copyright holder. You
                                agree not to:
                            </p>
                            <ul className="list-inside list-disc space-y-2 pl-4">
                                <li>
                                    Download copyrighted content without authorization
                                </li>
                                <li>
                                    Violate any platform's terms of service
                                </li>
                                <li>
                                    Use the service for commercial purposes without permission
                                </li>
                                <li>
                                    Redistribute downloaded content without rights
                                </li>
                                <li>
                                    Attempt to bypass technical protection measures
                                </li>
                            </ul>

                            <h3 className="text-xl font-semibold text-foreground">
                                2. User Responsibility
                            </h3>
                            <p>
                                You are solely responsible for ensuring you have the legal right
                                to download any content using our service. ClipSave is not liable
                                for any misuse of the service or violations of copyright law or
                                platform terms of service.
                            </p>

                            <h3 className="text-xl font-semibold text-foreground">
                                3. Service Limitations
                            </h3>
                            <p>
                                ClipSave is provided "as is" without warranties of any kind. We
                                may modify, suspend, or discontinue the service at any time
                                without notice.
                            </p>
                        </div>
                    </section>

                    {/* Copyright Policy */}
                    <section id="copyright" className="border-t border-border pt-12">
                        <h2 className="mb-4 text-3xl font-bold text-foreground">
                            Copyright Policy
                        </h2>
                        <div className="space-y-4 text-muted-foreground">
                            <p>
                                ClipSave respects intellectual property rights and expects users
                                to do the same.
                            </p>

                            <h3 className="text-xl font-semibold text-foreground">
                                Your Content Rights
                            </h3>
                            <p>
                                When you upload content to social media platforms, you typically
                                retain copyright ownership. However, you grant the platform
                                certain licenses to use your content. ClipSave is designed to help
                                you download your own content that you have the right to access.
                            </p>

                            <h3 className="text-xl font-semibold text-foreground">
                                Third-Party Content
                            </h3>
                            <p className="font-semibold text-destructive">
                                ⚠️ WARNING: Downloading videos created by others without permission
                                is illegal and violates copyright law, even if the video is
                                publicly accessible.
                            </p>
                            <p>
                                You must obtain explicit permission from the copyright holder
                                before downloading content you did not create. Fair use exceptions
                                are limited and complex; consult a legal professional if unsure.
                            </p>

                            <h3 className="text-xl font-semibold text-foreground">
                                DMCA Compliance
                            </h3>
                            <p>
                                If you believe content on our platform violates your copyright,
                                please contact us at{" "}
                                <a
                                    href="mailto:dmca@clipsave.example"
                                    className="text-primary hover:underline"
                                >
                                    dmca@clipsave.example
                                </a>{" "}
                                with the required information under the Digital Millennium
                                Copyright Act (DMCA).
                            </p>
                        </div>
                    </section>

                    {/* Privacy Policy */}
                    <section id="privacy" className="border-t border-border pt-12">
                        <h2 className="mb-4 text-3xl font-bold text-foreground">
                            Privacy Policy
                        </h2>
                        <div className="space-y-4 text-muted-foreground">
                            <h3 className="text-xl font-semibold text-foreground">
                                Data Collection
                            </h3>
                            <p>
                                ClipSave collects minimal data necessary to provide the service:
                            </p>
                            <ul className="list-inside list-disc space-y-2 pl-4">
                                <li>
                                    URLs you submit for processing (temporarily, not stored)
                                </li>
                                <li>
                                    IP address for rate limiting and abuse prevention
                                </li>
                                <li>
                                    Anonymous usage statistics for service improvement
                                </li>
                            </ul>

                            <h3 className="text-xl font-semibold text-foreground">
                                Data Storage
                            </h3>
                            <p>
                                We do NOT store your videos or personal information. Video
                                processing happens in real-time, and download links are temporary
                                (expire after 1 hour). We use industry-standard encryption for all
                                data transmission.
                            </p>

                            <h3 className="text-xl font-semibold text-foreground">
                                Third-Party Services
                            </h3>
                            <p>
                                We may use third-party analytics services to improve our product.
                                These services have their own privacy policies governing the use
                                of your information.
                            </p>
                        </div>
                    </section>

                    {/* Contact */}
                    <section className="border-t border-border pt-12">
                        <h2 className="mb-4 text-3xl font-bold text-foreground">
                            Contact Us
                        </h2>
                        <p className="text-muted-foreground">
                            If you have questions about these terms, please contact us at{" "}
                            <a
                                href="mailto:legal@clipsave.example"
                                className="text-primary hover:underline"
                            >
                                legal@clipsave.example
                            </a>
                            .
                        </p>
                    </section>
                </div>

                {/* Last Updated */}
                <div className="mt-12 text-center text-sm text-muted-foreground">
                    <p>Last updated: December 2025</p>
                </div>
            </div>
        </div>
    );
}
