"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("all")

  const categories = [
    { id: "all", label: "All Content" },
    { id: "lifestyle", label: "Lifestyle" },
    { id: "fitness", label: "Fitness" },
    { id: "fashion", label: "Fashion" },
    { id: "wellness", label: "Wellness" },
  ]

  const galleryItems = [
    { id: 1, category: "lifestyle", image: "lifestyle content with AI woman in modern setting" },
    { id: 2, category: "fitness", image: "AI woman doing yoga or workout in gym" },
    { id: 3, category: "fashion", image: "AI woman in stylish outfit fashion photography" },
    { id: 4, category: "wellness", image: "AI woman meditation wellness spa setting" },
    { id: 5, category: "lifestyle", image: "AI woman cooking healthy meal in kitchen" },
    { id: 6, category: "fitness", image: "AI woman running outdoors fitness motivation" },
    { id: 7, category: "fashion", image: "AI woman street style fashion urban setting" },
    { id: 8, category: "wellness", image: "AI woman skincare routine beauty wellness" },
  ]

  const filteredItems =
    activeCategory === "all" ? galleryItems : galleryItems.filter((item) => item.category === activeCategory)

  return (
    <section id="gallery" className="py-20 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-balance">
            Content <span className="text-primary">Gallery</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Explore Ella Rose's diverse portfolio showcasing her versatility across different content categories and
            styles.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground pulse-glow"
                  : "bg-card text-foreground hover:bg-primary/10 border border-border"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <Card
              key={item.id}
              className="overflow-hidden border-primary/20 hover:border-primary/40 transition-all duration-300 group"
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={`/abstract-geometric-shapes.png?height=300&width=300&query=${item.image}`}
                  alt={`Ella Rose ${item.category} content`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 hologram-flicker"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
