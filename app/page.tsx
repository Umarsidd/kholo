import { HeroSection } from "@/components/features/HeroSection";
import { Zap, Shield, Globe } from "lucide-react";

export default function HomePage() {
  return (
    <div>
      <HeroSection />

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-background via-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-black bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent md:text-5xl">
              Why Choose Us?
            </h2>
            <p className="text-xl text-muted-foreground font-medium">
              Fast, secure, and easy to use
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Feature 1 */}
            <div className="group rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 p-8 shadow-xl transition-all hover:shadow-2xl hover:scale-105 hover:border-primary/40">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-green-400 to-green-600 shadow-lg group-hover:scale-110 transition-transform">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="mb-3 text-2xl font-bold text-foreground">
                Lightning Fast
              </h3>
              <p className="text-muted-foreground font-medium">
                Get your downloads in seconds. Just paste the URL and go!
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group rounded-2xl border-2 border-secondary/20 bg-gradient-to-br from-card via-card to-secondary/5 p-8 shadow-xl transition-all hover:shadow-2xl hover:scale-105 hover:border-secondary/40">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 shadow-lg group-hover:scale-110 transition-transform">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="mb-3 text-2xl font-bold text-foreground">
                Safe & Secure
              </h3>
              <p className="text-muted-foreground font-medium">
                Your data is private. No registration or personal info required.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group rounded-2xl border-2 border-accent/20 bg-gradient-to-br from-card via-card to-accent/5 p-8 shadow-xl transition-all hover:shadow-2xl hover:scale-105 hover:border-accent/40">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-400 to-purple-600 shadow-lg group-hover:scale-110 transition-transform">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <h3 className="mb-3 text-2xl font-bold text-foreground">
                Multi-Platform
              </h3>
              <p className="text-muted-foreground font-medium">
                Download from Instagram and more platforms coming soon!
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
