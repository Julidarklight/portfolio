"use client"

import { useRef, useEffect } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Sphere, Box, Torus } from "@react-three/drei"
import type * as THREE from "three"

function FloatingShape({
  position,
  geometry,
  color,
}: { position: [number, number, number]; geometry: "sphere" | "box" | "torus"; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const mousePosition = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mousePosition.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1,
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  useFrame((state) => {
    if (!meshRef.current) return

    const time = state.clock.getElapsedTime()

    // Floating animation
    meshRef.current.position.y = position[1] + Math.sin(time + position[0]) * 0.5

    // Mouse interaction
    meshRef.current.rotation.x += 0.01
    meshRef.current.rotation.y += 0.01

    // Subtle mouse following
    meshRef.current.position.x += (mousePosition.current.x * 0.5 - meshRef.current.position.x) * 0.02
    meshRef.current.position.z += (mousePosition.current.y * 0.5 - meshRef.current.position.z) * 0.02
  })

  const ShapeComponent = geometry === "sphere" ? Sphere : geometry === "box" ? Box : Torus

  return (
    <ShapeComponent ref={meshRef} position={position} args={geometry === "torus" ? [1, 0.3, 16, 100] : [1, 1, 1]}>
      <meshStandardMaterial color={color} transparent opacity={0.1} wireframe={Math.random() > 0.5} />
    </ShapeComponent>
  )
}

function Scene() {
  const shapes = [
    { position: [-8, 2, -5] as [number, number, number], geometry: "sphere" as const, color: "#8b5cf6" },
    { position: [8, -2, -8] as [number, number, number], geometry: "box" as const, color: "#ec4899" },
    { position: [-6, -4, -3] as [number, number, number], geometry: "torus" as const, color: "#06b6d4" },
    { position: [6, 4, -6] as [number, number, number], geometry: "sphere" as const, color: "#f59e0b" },
    { position: [0, -6, -4] as [number, number, number], geometry: "box" as const, color: "#10b981" },
    { position: [-4, 6, -7] as [number, number, number], geometry: "torus" as const, color: "#ef4444" },
  ]

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />

      {shapes.map((shape, index) => (
        <FloatingShape key={index} position={shape.position} geometry={shape.geometry} color={shape.color} />
      ))}
    </>
  )
}

export default function ThreeBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }} style={{ background: "transparent" }}>
        <Scene />
      </Canvas>
    </div>
  )
}
