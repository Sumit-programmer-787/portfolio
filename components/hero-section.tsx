"use client"

import Link from "next/link"
import Image from "next/image"
import { Github, Linkedin, Mail, Download, ArrowDown } from "lucide-react"
import { motion } from "framer-motion"
import { MotionButton, MotionPress } from "@/components/motion-controls"
import { useEmailPopup } from "@/components/email-popup"
import { EASE } from "@/lib/motion"

const RESUME = "/Sumit_Kumar_Resume.pdf"

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
}

export function HeroSection() {
  const { openEmailPopup } = useEmailPopup()

  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 px-4 overflow-hidden">
      <motion.div
        className="container mx-auto max-w-6xl"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
          <div className="w-full md:w-1/2 space-y-6">
            <div>
              <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-bold tracking-tight">
                Sumit Kumar
              </motion.h1>
              <motion.p
                variants={fadeUp}
                className="text-2xl md:text-3xl font-semibold mt-2 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
              >
                Full Stack Developer
              </motion.p>
            </div>
            <motion.p variants={fadeUp} className="text-lg text-gray-600 dark:text-gray-300">
              I build full-stack web apps with React.js, Node.js, Express.js and MongoDB. Looking for Software
              Developer roles and internships.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <MotionButton asChild className="relative overflow-hidden group">
                <Link href="#contact">
                  <span className="relative z-10">Get in Touch</span>
                  <span className="absolute inset-0 bg-white dark:bg-gray-800 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
                </Link>
              </MotionButton>
              <MotionButton asChild variant="outline" className="relative overflow-hidden group">
                <Link href="#projects">
                  <span className="relative z-10">View Projects</span>
                  <span className="absolute inset-0 bg-purple-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
                </Link>
              </MotionButton>
              <MotionButton asChild variant="secondary" className="relative overflow-hidden group">
                <a href={RESUME} download="Sumit_Kumar_Resume.pdf">
                  <Download className="w-4 h-4" />
                  <span className="relative z-10">Resume</span>
                  <span className="absolute inset-0 bg-purple-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
                </a>
              </MotionButton>
            </motion.div>
            <motion.div variants={fadeUp} className="flex gap-4 pt-2">
              <MotionPress lift>
                <Link
                  href="https://www.linkedin.com/in/sumit-kumar-42391b353k"
                  target="_blank"
                  aria-label="LinkedIn"
                  className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                >
                  <Linkedin className="w-6 h-6" />
                </Link>
              </MotionPress>
              <MotionPress lift>
                <Link
                  href="https://github.com/Sumit-programmer-787"
                  target="_blank"
                  aria-label="GitHub"
                  className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
                >
                  <Github className="w-6 h-6" />
                </Link>
              </MotionPress>
              <MotionPress lift>
                <button
                  type="button"
                  onClick={openEmailPopup}
                  aria-label="Email"
                  aria-haspopup="dialog"
                  className="text-gray-600 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400 transition-colors"
                >
                  <Mail className="w-6 h-6" />
                </button>
              </MotionPress>
            </motion.div>
          </div>
          <motion.div
            className="w-full md:w-1/2 flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-xl">
              <Image
                src="/images/profile.png"
                alt="Sumit Kumar, Full Stack Developer"
                fill
                priority
                sizes="(min-width: 768px) 320px, 256px"
                className="object-cover object-center"
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          <MotionPress lift hoverScale={1.1}>
            <Link
              href="#about"
              aria-label="Scroll to About section"
              className="text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
            >
              <ArrowDown className="w-6 h-6" />
            </Link>
          </MotionPress>
        </motion.div>
      </motion.div>
    </section>
  )
}
