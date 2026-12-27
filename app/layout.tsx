import type React from "react"
import "@/app/globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { MotionProvider } from "@/components/motion-provider"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Toaster } from "@/components/ui/toaster"
import { EmailPopupProvider } from "@/components/email-popup"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Sumit Kumar | Full Stack Developer",
  description:
    "Portfolio of Sumit Kumar, Full Stack Developer building web apps with React.js, Node.js, Express.js and MongoDB. Open to Software Developer roles and internships.",
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <MotionProvider>
            <EmailPopupProvider>
              {children}
              <Toaster />
            </EmailPopupProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
