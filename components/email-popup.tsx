"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Check, Copy, ExternalLink, Mail, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EASE } from "@/lib/motion"

export const CONTACT_EMAIL = "sumitkumar787se@gmail.com"
const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}`

interface EmailPopupContextValue {
  openEmailPopup: () => void
}

const EmailPopupContext = createContext<EmailPopupContextValue | null>(null)

export function useEmailPopup() {
  const context = useContext(EmailPopupContext)
  if (!context) {
    throw new Error("useEmailPopup must be used inside EmailPopupProvider")
  }
  return context
}

async function copyToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const textarea = document.createElement("textarea")
    textarea.value = text
    textarea.setAttribute("readonly", "")
    textarea.style.position = "fixed"
    textarea.style.opacity = "0"
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand("copy")
    document.body.removeChild(textarea)
  }
}

export function EmailPopupProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previouslyFocusedRef = useRef<HTMLElement | null>(null)
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const openEmailPopup = useCallback(() => {
    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    setCopied(false)
    setIsOpen(true)
  }, [])

  const closeEmailPopup = useCallback(() => setIsOpen(false), [])

  useEffect(() => {
    if (!isOpen) return
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeEmailPopup()
        return
      }
      if (event.key !== "Tab") return

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      )
      if (!focusable || focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      previouslyFocusedRef.current?.focus()
    }
  }, [isOpen, closeEmailPopup])

  useEffect(
    () => () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    },
    []
  )

  const handleCopy = async () => {
    await copyToClipboard(CONTACT_EMAIL)
    setCopied(true)
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    copyTimerRef.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <EmailPopupContext.Provider value={{ openEmailPopup }}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={closeEmailPopup}
              aria-hidden="true"
            />
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="email-popup-title"
              className="relative w-full max-w-sm rounded-xl border border-gray-200 bg-white p-6 shadow-2xl dark:border-gray-700 dark:bg-gray-800"
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeEmailPopup}
                aria-label="Close email options"
                className="absolute right-3 top-3 rounded-md p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
              <h2
                id="email-popup-title"
                className="mb-5 pr-8 text-lg font-semibold leading-relaxed text-gray-900 dark:text-gray-100"
              >
                Send me an email at{" "}
                <span className="break-words text-purple-600 dark:text-purple-400">{CONTACT_EMAIL}</span>
              </h2>
              <div className="flex flex-col gap-3">
                <Button asChild className="w-full">
                  <a href={`mailto:${CONTACT_EMAIL}`}>
                    <Mail className="h-4 w-4" />
                    Open Email App
                  </a>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <a href={GMAIL_COMPOSE_URL} target="_blank" rel="noreferrer">
                    <ExternalLink className="h-4 w-4" />
                    Open in Gmail
                  </a>
                </Button>
                <Button type="button" variant="outline" className="w-full" onClick={handleCopy}>
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span aria-live="polite">{copied ? "Copied" : "Copy Email"}</span>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </EmailPopupContext.Provider>
  )
}

interface EmailIconButtonProps {
  className?: string
  iconClassName?: string
}

export function EmailIconButton({ className, iconClassName = "w-5 h-5" }: EmailIconButtonProps) {
  const { openEmailPopup } = useEmailPopup()
  return (
    <button
      type="button"
      onClick={openEmailPopup}
      aria-label="Email"
      aria-haspopup="dialog"
      className={className}
    >
      <Mail className={iconClassName} aria-hidden="true" />
    </button>
  )
}

export function EmailAddressButton() {
  const { openEmailPopup } = useEmailPopup()
  return (
    <button
      type="button"
      onClick={openEmailPopup}
      aria-haspopup="dialog"
      className="flex items-center text-left text-gray-700 transition-colors hover:text-purple-600 dark:text-gray-300 dark:hover:text-purple-400"
    >
      <Mail className="mr-3 h-5 w-5 shrink-0 text-purple-600" aria-hidden="true" />
      <span>{CONTACT_EMAIL}</span>
    </button>
  )
}
