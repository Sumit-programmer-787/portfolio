"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { ChefHat, Coffee, MessageCircle, Printer, Smartphone } from "lucide-react"
import { cn } from "@/lib/utils"
import { EASE } from "@/lib/motion"

const outputs = [
  { icon: Smartphone, label: "Digital menu" },
  { icon: Printer, label: "Counter menu" },
  { icon: ChefHat, label: "Kitchen prep" },
  { icon: MessageCircle, label: "WhatsApp update" },
]

export function ChaiBoardVisual() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.3 })
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (reduce || !inView) return
    const id = setInterval(() => setActive((current) => (current + 1) % outputs.length), 1300)
    return () => clearInterval(id)
  }, [reduce, inView])

  return (
    <div ref={ref} aria-hidden="true" className="w-full max-w-md">
      <div className="mx-auto flex w-fit items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <Coffee className="h-5 w-5 text-purple-600 dark:text-purple-400" />
        <span className="text-sm font-semibold">One menu</span>
      </div>
      <motion.div
        className="mx-auto h-6 w-0.5 bg-purple-400"
        animate={reduce ? { opacity: 1 } : { opacity: [0.3, 1, 0.3] }}
        transition={reduce ? { duration: 0 } : { duration: 1.3, repeat: Infinity }}
      />
      <div className="grid grid-cols-2 gap-3">
        {outputs.map(({ icon: Icon, label }, index) => (
          <motion.div
            key={label}
            className={cn(
              "rounded-xl border bg-white p-3 shadow-sm transition-colors duration-300 dark:bg-gray-800",
              active === index ? "border-purple-500" : "border-gray-200 dark:border-gray-700",
            )}
            animate={{ scale: active === index ? 1.04 : 1 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            <Icon className="h-4 w-4 text-purple-600 dark:text-purple-400" />
            <p className="mt-2 text-xs font-medium">{label}</p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-gray-200 dark:bg-gray-700" />
            <div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-gray-200 dark:bg-gray-700" />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
