"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { Clock, Trophy } from "lucide-react"
import { cn } from "@/lib/utils"
import { EASE } from "@/lib/motion"

const optionBars = ["w-full", "w-4/5", "w-11/12", "w-3/4"]

const leaderboard = [
  {
    name: "Player A",
    bar: "w-full",
    avatar: "bg-purple-100 text-purple-700 dark:bg-purple-900/60 dark:text-purple-200",
  },
  {
    name: "Player B",
    bar: "w-4/5",
    avatar: "bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-200",
  },
  {
    name: "Player C",
    bar: "w-3/5",
    avatar: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-200",
  },
  {
    name: "Player D",
    bar: "w-2/5",
    avatar: "bg-amber-100 text-amber-700 dark:bg-amber-900/60 dark:text-amber-200",
  },
]

export function QuizSprintVisual() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.3 })
  const [selected, setSelected] = useState(0)

  useEffect(() => {
    if (reduce || !inView) return
    const id = setInterval(() => setSelected((current) => (current + 1) % optionBars.length), 1300)
    return () => clearInterval(id)
  }, [reduce, inView])

  return (
    <div ref={ref} aria-hidden="true" className="grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-[1.3fr_1fr]">
      {/* Quiz card */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-purple-600 dark:text-purple-400">
            Quiz
          </span>
          <div className="relative flex h-10 w-10 items-center justify-center">
            <svg viewBox="0 0 36 36" className="h-10 w-10 -rotate-90">
              <circle
                cx="18"
                cy="18"
                r="15"
                fill="none"
                strokeWidth="3"
                className="stroke-gray-200 dark:stroke-gray-700"
              />
              <motion.circle
                cx="18"
                cy="18"
                r="15"
                fill="none"
                strokeWidth="3"
                strokeLinecap="round"
                className="stroke-purple-600"
                initial={{ pathLength: 1 }}
                animate={reduce ? { pathLength: 0.72 } : { pathLength: [1, 0.72] }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { duration: 0.6, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }
                }
              />
            </svg>
            <Clock className="absolute h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
          </div>
        </div>

        <div className="mt-2 space-y-1.5">
          <div className="h-2.5 w-11/12 rounded-full bg-gray-200 dark:bg-gray-700" />
          <div className="h-2.5 w-3/5 rounded-full bg-gray-200 dark:bg-gray-700" />
        </div>

        <div className="mt-4 space-y-2">
          {optionBars.map((width, index) => {
            const isSelected = selected === index
            return (
              <motion.div
                key={index}
                className={cn(
                  "flex items-center gap-2 rounded-lg border px-2.5 py-2 transition-colors duration-300",
                  isSelected
                    ? "border-purple-500 bg-purple-50 dark:bg-purple-900/40"
                    : "border-gray-200 dark:border-gray-700",
                )}
                animate={{ scale: isSelected ? 1.02 : 1 }}
                transition={{ duration: 0.25, ease: EASE }}
              >
                <span
                  className={cn(
                    "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300",
                    isSelected ? "border-purple-600" : "border-gray-300 dark:border-gray-600",
                  )}
                >
                  {isSelected && <span className="h-2 w-2 rounded-full bg-purple-600" />}
                </span>
                <span
                  className={cn(
                    "h-2 rounded-full transition-colors duration-300",
                    width,
                    isSelected ? "bg-purple-300 dark:bg-purple-500/70" : "bg-gray-200 dark:bg-gray-700",
                  )}
                />
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Leaderboard */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="flex items-center gap-1.5">
          <Trophy className="h-3.5 w-3.5 text-amber-500" />
          <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-300">
            Leaderboard
          </span>
        </div>
        <ul className="mt-3 space-y-2.5">
          {leaderboard.map((player, index) => (
            <motion.li
              key={player.name}
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: 8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.1 + index * 0.08, ease: EASE }}
            >
              <span
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
                  player.avatar,
                )}
              >
                {player.name.slice(-1)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[11px] font-medium text-gray-700 dark:text-gray-200">
                  {player.name}
                </span>
                <span className="mt-1 block h-1.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
                  <span
                    className={cn(
                      "block h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-500",
                      player.bar,
                    )}
                  />
                </span>
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  )
}
