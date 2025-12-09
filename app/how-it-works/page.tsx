export default function HowItWorksPage() {
    return (
        <div className="py-16">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="mb-16 text-center">
                    <h1 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">
                        How It Works
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        Download your videos in three simple steps
                    </p>
                </div>

                {/* Steps */}
                <div className="mx-auto max-w-4xl space-y-12">
                    {/* Step 1 */}
                    <div className="flex flex-col gap-6 md:flex-row md:items-center">
                        <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-2xl font-bold text-white shadow-lg">
                            1
                        </div>
                        <div className="flex-1">
                            <h3 className="mb-2 text-2xl font-semibold text-foreground">
                                Paste Your Video URL
                            </h3>
                            <p className="text-muted-foreground">
                                Copy the link to your video from Instagram, Facebook, or Terabox
                                and paste it into the input field on our homepage. Make sure
                                it's a video you own or have permission to download.
                            </p>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="flex flex-col gap-6 md:flex-row md:items-center">
                        <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-2xl font-bold text-white shadow-lg">
                            2
                        </div>
                        <div className="flex-1">
                            <h3 className="mb-2 text-2xl font-semibold text-foreground">
                                Choose Quality & Confirm Rights
                            </h3>
                            <p className="text-muted-foreground">
                                Select your preferred video quality from the available options.
                                Then, confirm that you own this content or have explicit
                                permission to download it. This is required for legal
                                compliance.
                            </p>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="flex flex-col gap-6 md:flex-row md:items-center">
                        <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-2xl font-bold text-white shadow-lg">
                            3
                        </div>
                        <div className="flex-1">
                            <h3 className="mb-2 text-2xl font-semibold text-foreground">
                                Download Your Video
                            </h3>
                            <p className="text-muted-foreground">
                                Click the download button to get your video. The link will be
                                valid for a limited time. Save your content and enjoy!
                            </p>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-16 text-center">
                    <a
                        href="/"
                        className="inline-block rounded-lg bg-gradient-to-r from-primary to-accent px-8 py-3 font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
                    >
                        Try It Now
                    </a>
                </div>
            </div>
        </div>
    );
}
