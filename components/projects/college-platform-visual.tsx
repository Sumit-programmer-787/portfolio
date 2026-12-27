"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { GraduationCap } from "lucide-react"
import { cn } from "@/lib/utils"
import { EASE } from "@/lib/motion"

const rows = ["w-11/12", "w-3/4", "w-5/6"]

export function CollegePlatformVisual() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.3 })
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (reduce || !inView) return
    const id = setInterval(() => setActive((current) => (current + 1) % rows.length), 1300)
    return () => clearInterval(id)
  }, [reduce, inView])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-4 shadow-md dark:border-gray-700 dark:bg-gray-800"
    >
      <div className="flex items-center gap-2">
        <GraduationCap className="h-5 w-5 text-purple-600 dark:text-purple-400" />
        <span className="text-sm font-semibold">College Platform</span>
      </div>
      <div className="mt-4 space-y-3">
        {rows.map((width, index) => (
          <motion.div
            key={width}
            className={cn(
              "flex items-center gap-3 rounded-lg border p-3 transition-colors duration-300",
              active === index
                ? "border-purple-500 bg-purple-50 dark:bg-purple-900/40"
                : "border-gray-200 dark:border-gray-700",
            )}
            animate={{ x: active === index ? 6 : 0 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            <span className="h-8 w-8 shrink-0 rounded-md bg-purple-200 dark:bg-purple-800/60" />
            <span className="flex-1 space-y-2">
              <span className={cn("block h-2 rounded-full bg-gray-300 dark:bg-gray-600", width)} />
              <span className="block h-2 w-1/2 rounded-full bg-gray-200 dark:bg-gray-700" />
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
