"use client"

import { Fragment, useEffect, useRef, useState, type ComponentType } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { Network } from "lucide-react"
import { SiPython, SiReact, SiRedis, SiSocketdotio } from "react-icons/si"
import type { IconType } from "react-icons"
import { cn } from "@/lib/utils"
import { EASE } from "@/lib/motion"

interface FlowNode {
  label: string
  icon: ComponentType<{ className?: string }>
  iconClass: string
}

// react-icons types its components as returning ReactNode, which React 18 JSX types reject.
const icon = (Icon: IconType) => Icon as unknown as FlowNode["icon"]

const nodes: FlowNode[] = [
  { label: "Network", icon: Network, iconClass: "text-gray-600 dark:text-gray-300" },
  { label: "Python / Scapy", icon: icon(SiPython), iconClass: "text-[#3776AB] dark:text-[#5CA8D8]" },
  { label: "Redis", icon: icon(SiRedis), iconClass: "text-[#DC382D] dark:text-[#FF5A4F]" },
  { label: "Socket.IO", icon: icon(SiSocketdotio), iconClass: "text-gray-900 dark:text-gray-100" },
  { label: "React dashboard", icon: icon(SiReact), iconClass: "text-[#0891B2] dark:text-[#61DAFB]" },
]

function HorizontalConnector({ delay, reduce }: { delay: number; reduce: boolean }) {
  return (
    <div className="relative mt-[21px] h-0.5 min-w-3 flex-1 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
      {!reduce && (
        <motion.span
          className="absolute top-0 h-0.5 w-6 rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
          initial={{ left: "-60%" }}
          animate={{ left: "110%" }}
          transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 0.45, delay, ease: "easeInOut" }}
        />
      )}
    </div>
  )
}

function VerticalConnector({ delay, reduce }: { delay: number; reduce: boolean }) {
  return (
    <div className="relative ml-[21px] h-5 w-0.5 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
      {!reduce && (
        <motion.span
          className="absolute left-0 h-4 w-0.5 rounded-full bg-purple-500"
          initial={{ top: "-80%" }}
          animate={{ top: "120%" }}
          transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 0.4, delay, ease: "easeInOut" }}
        />
      )}
    </div>
  )
}

function FlowNodeDot({ node, active }: { node: FlowNode; active: boolean }) {
  const Icon = node.icon
  return (
    <div className="flex w-16 shrink-0 flex-col items-center gap-1.5 text-center">
      <motion.div
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-full border bg-white shadow-sm transition-colors duration-300 dark:bg-gray-800",
          active ? "border-purple-500 ring-2 ring-purple-500/25" : "border-gray-200 dark:border-gray-700",
        )}
        animate={{ scale: active ? 1.06 : 1 }}
        transition={{ duration: 0.25, ease: EASE }}
      >
        <Icon
          className={cn(
            "h-5 w-5 transition-opacity duration-300",
            node.iconClass,
            active ? "opacity-100" : "opacity-70",
          )}
        />
      </motion.div>
      <span
        className={cn(
          "text-[11px] font-medium leading-tight transition-colors duration-300",
          active ? "text-purple-600 dark:text-purple-400" : "text-gray-500 dark:text-gray-400",
        )}
      >
        {node.label}
      </span>
    </div>
  )
}

function FlowNodeRow({ node, active }: { node: FlowNode; active: boolean }) {
  const Icon = node.icon
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-lg border px-3 py-2 transition-colors duration-300",
        active
          ? "border-purple-500 bg-purple-50 dark:bg-purple-900/30"
          : "border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800",
      )}
    >
      <span
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border bg-white dark:bg-gray-900",
          active ? "border-purple-500" : "border-gray-200 dark:border-gray-700",
        )}
      >
        <Icon className={cn("h-4 w-4", node.iconClass)} />
      </span>
      <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{node.label}</span>
    </div>
  )
}

export function DpiVisual() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.3 })
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (reduce || !inView) return
    const id = setInterval(() => setActive((current) => (current + 1) % nodes.length), 900)
    return () => clearInterval(id)
  }, [reduce, inView])

  const activeIndex = reduce ? -1 : active

  return (
    <div ref={ref} aria-hidden="true" className="w-full max-w-md">
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:border-amber-800/60 dark:bg-amber-900/30 dark:text-amber-300">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          In progress
        </span>
        <span className="text-[11px] font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500">
          Detection pipeline
        </span>
      </div>

      {/* Horizontal flow on larger screens */}
      <div className="hidden items-start sm:flex">
        {nodes.map((node, index) => (
          <Fragment key={node.label}>
            <FlowNodeDot node={node} active={activeIndex === index} />
            {index < nodes.length - 1 && (
              <HorizontalConnector delay={index * 0.2} reduce={Boolean(reduce)} />
            )}
          </Fragment>
        ))}
      </div>

      {/* Vertical flow on small screens */}
      <div className="flex flex-col sm:hidden">
        {nodes.map((node, index) => (
          <Fragment key={node.label}>
            <FlowNodeRow node={node} active={activeIndex === index} />
            {index < nodes.length - 1 && (
              <VerticalConnector delay={index * 0.2} reduce={Boolean(reduce)} />
            )}
          </Fragment>
        ))}
      </div>
    </div>
  )
}
