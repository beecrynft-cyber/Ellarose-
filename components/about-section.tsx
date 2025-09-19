import { Card } from "@/components/ui/card"

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-balance">
              The Perfect Blend of <span className="text-primary">AI & Humanity</span>
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Ella Rose represents the next evolution in digital content creation. Using cutting-edge AI technology, she
              delivers authentic, engaging content that resonates with real audiences while maintaining the scalability
              and consistency that only AI can provide.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4 border-primary/20">
                <h3 className="font-semibold text-primary mb-2">Ultra-Realistic</h3>
                <p className="text-sm text-muted-foreground">
                  Advanced AI rendering creates lifelike appearances and natural movements
                </p>
              </Card>

              <Card className="p-4 border-primary/20">
                <h3 className="font-semibold text-primary mb-2">Always On</h3>
                <p className="text-sm text-muted-foreground">
                  24/7 availability for content creation and audience engagement
                </p>
              </Card>

              <Card className="p-4 border-primary/20">
                <h3 className="font-semibold text-primary mb-2">Versatile</h3>
                <p className="text-sm text-muted-foreground">
                  Adapts to any brand voice, style, or content requirement
                </p>
              </Card>

              <Card className="p-4 border-primary/20">
                <h3 className="font-semibold text-primary mb-2">Scalable</h3>
                <p className="text-sm text-muted-foreground">
                  Create unlimited content across multiple platforms simultaneously
                </p>
              </Card>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="/ai-technology-neural-network-visualization-with-em.jpg"
                alt="AI Technology Visualization"
                className="w-full h-auto object-cover hologram-flicker"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-primary/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
