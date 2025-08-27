"use client"

import { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const skillBars = sectionRef.current.querySelectorAll(".skill-bar")

    skillBars.forEach((bar) => {
      const progress = bar.querySelector(".skill-progress") as HTMLElement
      const percentage = progress?.dataset.percentage || "0"

      gsap.fromTo(
        progress,
        { width: "0%" },
        {
          width: `${percentage}%`,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: bar,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      )
    })
  }, [])

  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "React/Next.js", level: 95 },
        { name: "JavaScript/TypeScript", level: 90 },
        { name: "HTML/CSS", level: 95 },
        { name: "GSAP/Three.js", level: 85 },
      ],
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Node.js", level: 88 },
        { name: "API Development", level: 90 },
        { name: "Database Design", level: 85 },
        { name: "Server Management", level: 80 },
      ],
    },
    {
      title: "Excel & Analytics",
      skills: [
        { name: "Advanced Excel", level: 98 },
        { name: "Dashboard Creation", level: 95 },
        { name: "Data Analysis", level: 92 },
        { name: "Business Intelligence", level: 88 },
      ],
    },
    {
      title: "Creative & Tools",
      skills: [
        { name: "Digital Drawing", level: 85 },
        { name: "UI/UX Design", level: 80 },
        { name: "Git/Version Control", level: 90 },
        { name: "Project Management", level: 85 },
      ],
    },
  ]

  return (
    <section id="skills" ref={sectionRef} className="py-20 bg-background/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            A comprehensive skill set built through years of experience and continuous learning
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <Card
              key={categoryIndex}
              className="bg-background/50 backdrop-blur-sm border-border/50 hover:border-purple-400/30 transition-all duration-300"
            >
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-center text-foreground">{category.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-bar">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-foreground/80 font-medium">{skill.name}</span>
                      <span className="text-foreground/60 text-sm">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-background/50 rounded-full h-2 overflow-hidden">
                      <div
                        className="skill-progress h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-300"
                        data-percentage={skill.level}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
