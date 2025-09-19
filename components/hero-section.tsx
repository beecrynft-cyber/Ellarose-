"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.1),transparent_70%)]" />

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-6xl lg:text-7xl font-bold text-balance">
                Meet <span className="text-primary">Ella Rose</span>
              </h1>
              <p className="text-xl text-muted-foreground">Ultra Realistic AI Digital Creator</p>
              <p className="text-lg text-foreground/80 max-w-lg text-pretty">
                The future of digital influence. Ella Rose creates authentic connections with your audience through
                lifestyle, fitness, fashion, and wellness content that feels genuinely human.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="pulse-glow">
                Start Your Campaign
              </Button>
              <Button variant="outline" size="lg">
                View Portfolio
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative w-full max-w-md mx-auto">
              {/* Main Image */}
              <div className="relative rounded-2xl overflow-hidden hologram-flicker">
                <img
                  src="/ultra-realistic-ai-woman-lifestyle-fashion-fitness.jpg"
                  alt="Ella Rose - Ultra Realistic AI Digital Creator"
                  className="w-full h-auto object-cover"
                />

                {/* Overlay Effects */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
                <div className="absolute inset-0 border-2 border-primary/30 rounded-2xl" />
              </div>

              {/* Floating Stats */}
              <div className="absolute -right-4 top-1/4 space-y-4">
                <Card className="p-4 bg-card/90 backdrop-blur-sm border-primary/20 neural-pulse">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">99.7%</div>
                    <div className="text-sm text-muted-foreground">Realism</div>
                  </div>
                </Card>

                <Card
                  className="p-4 bg-card/90 backdrop-blur-sm border-primary/20 neural-pulse"
                  style={{ animationDelay: "1s" }}
                >
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">24/7</div>
                    <div className="text-sm text-muted-foreground">Available</div>
                  </div>
                </Card>

                <Card
                  className="p-4 bg-card/90 backdrop-blur-sm border-primary/20 neural-pulse"
                  style={{ animationDelay: "2s" }}
                >
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">∞</div>
                    <div className="text-sm text-muted-foreground">Scalable</div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
