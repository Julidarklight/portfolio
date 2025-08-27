"use client"

import { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { Card, CardContent } from "@/components/ui/card"
import { Code, BarChart3, Palette, Gamepad2 } from "lucide-react"

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const cards = sectionRef.current.querySelectorAll(".interest-card")

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 50, rotationY: -15 },
        {
          opacity: 1,
          y: 0,
          rotationY: 0,
          duration: 0.8,
          delay: index * 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      )
    })
  }, [])

  const interests = [
    {
      icon: Code,
      title: "Web Development",
      description:
        "Full-stack development with modern frameworks. Building scalable applications, APIs, and business solutions.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: BarChart3,
      title: "Excel Mastery",
      description:
        "Advanced Excel expertise in dashboards, analytics, graphics, and data leveraging for business insights.",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: Palette,
      title: "Digital Art",
      description: "Creative expression through digital drawing and design, bringing visual concepts to life.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Gamepad2,
      title: "Gaming",
      description: "Passionate gamer exploring virtual worlds and understanding interactive user experiences.",
      gradient: "from-orange-500 to-red-500",
    },
  ]

  return (
    <section id="about" ref={sectionRef} className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto leading-relaxed">
            I'm a passionate developer from Madagascar who loves creating digital solutions that make a difference. My
            expertise spans from full-stack web development to advanced Excel analytics, with a creative touch inspired
            by my love for art and gaming.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {interests.map((interest, index) => (
            <Card
              key={index}
              className="interest-card group hover:scale-105 transition-all duration-300 bg-background/50 backdrop-blur-sm border-border/50 hover:border-purple-400/50"
            >
              <CardContent className="p-6 text-center">
                <div
                  className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${interest.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                >
                  <interest.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-purple-400 transition-colors">
                  {interest.title}
                </h3>
                <p className="text-foreground/70 text-sm leading-relaxed">{interest.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4 bg-background/30 backdrop-blur-sm rounded-full px-6 py-3 border border-border/30">
            <span className="text-foreground/70">📍</span>
            <span className="text-foreground/80">Based in Madagascar</span>
            <span className="text-foreground/70">•</span>
            <span className="text-foreground/80">Available for projects</span>
          </div>
        </div>
      </div>
    </section>
  )
}
