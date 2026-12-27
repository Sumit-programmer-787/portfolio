"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion"
import { Bath, BedDouble, House, MapPin, Pencil, Ruler, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { EASE } from "@/lib/motion"

type ListingAction = "edit" | "delete"

const amenities = [
  { icon: BedDouble, bar: "w-6" },
  { icon: Bath, bar: "w-5" },
  { icon: Ruler, bar: "w-7" },
]

export function WanderlustVisual() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.3 })
  const [action, setAction] = useState<ListingAction>("edit")

  useEffect(() => {
    if (reduce || !inView) return
    const id = setInterval(
      () => setAction((current) => (current === "edit" ? "delete" : "edit")),
      1700,
    )
    return () => clearInterval(id)
  }, [reduce, inView])

  const editing = !reduce && action === "edit"
  const deleting = !reduce && action === "delete"

  return (
    <div ref={ref} aria-hidden="true" className="relative w-full max-w-md">
      {/* Stacked listing cards behind the main card */}
      <div className="absolute left-4 right-4 top-4 h-full rounded-xl border border-gray-200 bg-white/70 dark:border-gray-700 dark:bg-gray-800/60" />
      <div className="absolute left-2 right-2 top-2 h-full rounded-xl border border-gray-200/80 bg-white/80 dark:border-gray-700/80 dark:bg-gray-800/80" />

      <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md dark:border-gray-700 dark:bg-gray-800">
        {/* Listing photo area */}
        <div className="relative flex h-32 items-center justify-center bg-gradient-to-br from-purple-200 via-purple-100 to-blue-200 dark:from-purple-900/60 dark:via-gray-800 dark:to-blue-900/60">
          <House className="h-11 w-11 text-purple-600/80 dark:text-purple-300/80" />
          <span className="absolute left-3 top-3 rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-semibold text-purple-700 backdrop-blur dark:bg-gray-900/70 dark:text-purple-200">
            Listing photo
          </span>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1">
                <p
                  className={cn(
                    "truncate text-sm font-semibold transition-colors duration-300",
                    editing ? "text-purple-600 dark:text-purple-400" : "text-gray-800 dark:text-gray-100",
                  )}
                >
                  Listing title
                </p>
                {editing && (
                  <motion.span
                    className="h-4 w-0.5 rounded-full bg-purple-600"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
                  />
                )}
              </div>
              <p className="mt-1 flex items-center gap-1 text-[11px] text-gray-500 dark:text-gray-400">
                <MapPin className="h-3 w-3" />
                Location
              </p>
            </div>
            <span className="h-3 w-14 shrink-0 rounded-full bg-gray-200 dark:bg-gray-700" />
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {amenities.map(({ icon: Icon, bar }, index) => (
              <span
                key={index}
                className="flex items-center gap-1.5 rounded-md border border-gray-200 px-2 py-1 dark:border-gray-700"
              >
                <Icon className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
                <span className={cn("h-1.5 rounded-full bg-gray-200 dark:bg-gray-600", bar)} />
              </span>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 dark:border-gray-700">
            <span className="h-3 w-16 rounded-full bg-gray-300 dark:bg-gray-600" />
            <div className="relative flex items-center gap-1.5">
              <AnimatePresence>
                {deleting && (
                  <motion.span
                    className="absolute -top-7 right-0 whitespace-nowrap rounded-md bg-red-500 px-2 py-0.5 text-[10px] font-medium text-white shadow-sm"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.2, ease: EASE }}
                  >
                    Delete listing?
                  </motion.span>
                )}
              </AnimatePresence>
              <span
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-md border transition-colors duration-300",
                  editing
                    ? "border-purple-500 bg-purple-600 text-white"
                    : "border-gray-200 text-gray-500 dark:border-gray-700 dark:text-gray-400",
                )}
              >
                <Pencil className="h-3.5 w-3.5" />
              </span>
              <span
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-md border transition-colors duration-300",
                  deleting
                    ? "border-red-500 bg-red-500 text-white"
                    : "border-gray-200 text-gray-500 dark:border-gray-700 dark:text-gray-400",
                )}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
