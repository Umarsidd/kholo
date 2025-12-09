import Link from "next/link";

export function Footer() {
    return (
        <footer className="border-t border-border bg-muted/30 py-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    {/* Brand */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
                                <span className="text-lg font-bold text-white">C</span>
                            </div>
                            <span className="text-lg font-bold">ClipSave</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Download your own social media videos safely and legally.
                        </p>
                    </div>

                    {/* Product */}
                    <div>
                        <h3 className="mb-3 font-semibold">Product</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link
                                    href="/how-it-works"
                                    className="text-muted-foreground hover:text-primary"
                                >
                                    How it Works
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/pricing"
                                    className="text-muted-foreground hover:text-primary"
                                >
                                    Pricing
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/faq"
                                    className="text-muted-foreground hover:text-primary"
                                >
                                    FAQ
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="mb-3 font-semibold">Legal</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link
                                    href="/legal"
                                    className="text-muted-foreground hover:text-primary"
                                >
                                    Terms of Use
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/legal#copyright"
                                    className="text-muted-foreground hover:text-primary"
                                >
                                    Copyright Policy
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/legal#privacy"
                                    className="text-muted-foreground hover:text-primary"
                                >
                                    Privacy Policy
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="mb-3 font-semibold">Support</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a
                                    href="mailto:support@clipsave.example"
                                    className="text-muted-foreground hover:text-primary"
                                >
                                    Contact Us
                                </a>
                            </li>
                            <li>
                                <Link
                                    href="/faq"
                                    className="text-muted-foreground hover:text-primary"
                                >
                                    Help Center
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-8 border-t border-border pt-6 text-center text-sm text-muted-foreground">
                    <p>
                        © {new Date().getFullYear()} ClipSave. All rights reserved.
                        <br />
                        <span className="mt-1 inline-block text-xs">
                            Only download videos you own or have permission to use.
                        </span>
                    </p>
                </div>
            </div>
        </footer>
    );
}
