"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Facebook, Instagram } from "lucide-react"

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!heroRef.current || !titleRef.current || !subtitleRef.current || !ctaRef.current) return

    const tl = gsap.timeline()

    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 100, scale: 0.8 },
      { opacity: 1, y: 0, scale: 1, duration: 1.5, ease: "power3.out" },
    )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
        "-=0.8",
      )
      .fromTo(ctaRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=0.5")

    // Floating animation for the title
    gsap.to(titleRef.current, {
      y: -10,
      duration: 3,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
    })
  }, [])

  const socialLinks = [
    { icon: Facebook, href: "https://www.facebook.com/Juliard.f.gaston/?locale=fr_FR", label: "Facebook" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/juliard-gaston-941a45236/", label: "LinkedIn" },
    { icon: Instagram, href: "https://www.instagram.com/ju2ananas/", label: "Instagram" },
    { icon: Github, href: "#", label: "GitHub" },
  ]

  return (
    <section id="home" ref={heroRef} className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-pink-900/20" />

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1
            ref={titleRef}
            className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent leading-tight"
          >
            Juliard Gaston
          </h1>

          <p
            ref={subtitleRef}
            className="text-xl md:text-2xl text-foreground/80 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            Full-Stack Developer & Excel Master
            <br />
            <span className="text-lg text-foreground/60">
              Creating digital experiences through code, data, and creativity
            </span>
          </p>

          <div ref={ctaRef} className="space-y-8">
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-full transform hover:scale-105 transition-all duration-200"
              >
                <a href="#projects">View My Work</a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-purple-400/50 hover:border-purple-400 px-8 py-3 rounded-full transform hover:scale-105 transition-all duration-200 bg-transparent"
              >
                <a href="#contact">Get In Touch</a>
              </Button>
            </div>

            <div className="flex justify-center space-x-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-background/10 backdrop-blur-sm border border-border/30 hover:border-purple-400/50 transition-all duration-200 hover:scale-110 group"
                >
                  <social.icon className="w-6 h-6 text-foreground/70 group-hover:text-purple-400 transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-foreground/50" />
        </div>
      </div>
    </section>
  )
}
