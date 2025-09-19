import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function ContactSection() {
  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-balance">
              Ready to Work with <span className="text-primary">Ella Rose</span>?
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Transform your brand's digital presence with AI-powered content creation that delivers authentic
              engagement and measurable results.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <Card className="p-6 border-primary/20">
                <h3 className="text-xl font-semibold text-primary mb-4">Get Started Today</h3>
                <p className="text-muted-foreground mb-6">
                  Ready to revolutionize your content strategy? Let's discuss how Ella Rose can elevate your brand's
                  digital presence.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full pulse-glow" />
                    <span>Custom content packages available</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full pulse-glow" />
                    <span>Multi-platform optimization</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full pulse-glow" />
                    <span>24/7 content creation capability</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full pulse-glow" />
                    <span>Real-time performance analytics</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-primary/20">
                <h3 className="text-xl font-semibold text-primary mb-4">Partnership Benefits</h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary">10x</div>
                    <div className="text-sm text-muted-foreground">Content Output</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">50%</div>
                    <div className="text-sm text-muted-foreground">Cost Reduction</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">24/7</div>
                    <div className="text-sm text-muted-foreground">Availability</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">∞</div>
                    <div className="text-sm text-muted-foreground">Scalability</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* CTA Section */}
            <div className="space-y-8">
              <Card className="p-8 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
                <h3 className="text-2xl font-bold text-center mb-6">Start Your Campaign</h3>
                <div className="space-y-4">
                  <Button size="lg" className="w-full pulse-glow">
                    Book a Consultation
                  </Button>
                  <Button variant="outline" size="lg" className="w-full bg-transparent">
                    View Pricing Plans
                  </Button>
                  <Button variant="ghost" size="lg" className="w-full">
                    Download Media Kit
                  </Button>
                </div>
              </Card>

              <div className="text-center space-y-4">
                <p className="text-sm text-muted-foreground">Join leading brands already working with Ella Rose</p>
                <div className="flex justify-center items-center gap-8 opacity-60">
                  <div className="w-16 h-8 bg-muted rounded flex items-center justify-center text-xs">Brand 1</div>
                  <div className="w-16 h-8 bg-muted rounded flex items-center justify-center text-xs">Brand 2</div>
                  <div className="w-16 h-8 bg-muted rounded flex items-center justify-center text-xs">Brand 3</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
