"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll } from "framer-motion"
import { AnimatedSection } from "@/components/animated-section"

export interface ExperienceItem {
  role: string
  company: string
  location: string
  period: string
  points: string[]
}

export function ExperienceSection({ items }: { items: ExperienceItem[] }) {
  const timelineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  })
  const reduce = useReducedMotion()

  return (
    <section id="experience" className="scroll-mt-16 py-16 px-4 bg-gray-50 dark:bg-gray-900 relative">
      <div className="container mx-auto max-w-6xl relative z-10">
        <AnimatedSection>
          <h2 className="text-3xl font-bold mb-8 text-center">Professional Experience</h2>
        </AnimatedSection>

        <div ref={timelineRef} className="relative mx-auto max-w-3xl">
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 h-full w-0.5 rounded-full bg-gray-200 dark:bg-gray-700"
          />
          <motion.div
            aria-hidden="true"
            className="absolute left-0 top-0 h-full w-0.5 rounded-full bg-purple-600"
            style={{ scaleY: reduce ? 1 : scrollYProgress, transformOrigin: "top" }}
          />

          <div className="space-y-8">
            {items.map((item, index) => (
              <AnimatedSection key={item.role} delay={index * 0.08}>
                <div className="relative pl-7 md:pl-9">
                  <span
                    aria-hidden="true"
                    className="absolute left-px top-7 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-purple-600 bg-white ring-4 ring-gray-50 dark:bg-gray-900 dark:ring-gray-900"
                  >
                    <span className="absolute inset-1 rounded-full bg-purple-600" />
                  </span>
                  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4 border-purple-600 hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold">{item.role}</h3>
                        <p className="text-purple-600 dark:text-purple-400 font-medium">
                          {item.company} · {item.location}
                        </p>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 mt-2 md:mt-0">{item.period}</p>
                    </div>
                    <ul className="space-y-2 list-disc list-inside text-gray-700 dark:text-gray-300">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
