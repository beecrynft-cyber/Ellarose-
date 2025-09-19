import { Card } from "@/components/ui/card"

export default function CapabilitiesSection() {
  const capabilities = [
    {
      title: "Lifestyle Content",
      description: "Authentic daily life moments, travel experiences, and personal stories that connect with audiences",
      icon: "🌟",
    },
    {
      title: "Fitness & Wellness",
      description: "Workout routines, nutrition tips, and wellness advice delivered with expertise and motivation",
      icon: "💪",
    },
    {
      title: "Fashion & Beauty",
      description: "Style inspiration, product showcases, and beauty tutorials with impeccable taste",
      icon: "👗",
    },
    {
      title: "Brand Partnerships",
      description: "Seamless product integrations and authentic brand storytelling that drives engagement",
      icon: "🤝",
    },
    {
      title: "Social Media",
      description: "Multi-platform content creation optimized for Instagram, TikTok, YouTube, and more",
      icon: "📱",
    },
    {
      title: "Live Interaction",
      description: "Real-time audience engagement through live streams, Q&As, and interactive content",
      icon: "🎥",
    },
  ]

  return (
    <section id="capabilities" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-balance">
            Unlimited <span className="text-primary">Capabilities</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Ella Rose excels across multiple content categories, delivering professional-quality results that engage and
            inspire your target audience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((capability, index) => (
            <Card
              key={index}
              className="p-6 border-primary/20 hover:border-primary/40 transition-all duration-300 neural-pulse"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="text-4xl mb-4">{capability.icon}</div>
              <h3 className="text-xl font-semibold text-primary mb-3">{capability.title}</h3>
              <p className="text-muted-foreground text-pretty">{capability.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
