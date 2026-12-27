"use client"

import type { ReactNode } from "react"
import { motion } from "framer-motion"
import { Button, type ButtonProps } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const PRESS = { duration: 0.2 }

interface MotionButtonProps extends ButtonProps {
  wrapperClassName?: string
}

export function MotionButton({ wrapperClassName, ...props }: MotionButtonProps) {
  return (
    <motion.div
      className={cn("inline-flex", wrapperClassName)}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={PRESS}
    >
      <Button {...props} />
    </motion.div>
  )
}

interface MotionPressProps {
  children: ReactNode
  className?: string
  hoverScale?: number
  lift?: boolean
}

export function MotionPress({ children, className, hoverScale = 1.12, lift = false }: MotionPressProps) {
  return (
    <motion.div
      className={cn("inline-flex", className)}
      whileHover={lift ? { scale: hoverScale, y: -2 } : { scale: hoverScale }}
      whileTap={{ scale: 0.94 }}
      transition={PRESS}
    >
      {children}
    </motion.div>
  )
}
