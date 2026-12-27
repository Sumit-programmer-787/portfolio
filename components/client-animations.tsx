"use client"

import dynamic from "next/dynamic"

// Dynamically import client components with SSR disabled
export const ParticleBackground = dynamic(
  () => import("@/components/particle-background").then((mod) => mod.ParticleBackground),
  { ssr: false },
)
export const AnimatedGradientBackground = dynamic(
  () => import("@/components/ui/animated-gradient-background").then((mod) => mod.AnimatedGradientBackground),
  { ssr: false },
)
