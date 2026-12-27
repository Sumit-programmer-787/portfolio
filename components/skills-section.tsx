"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AnimatedSection } from "@/components/animated-section"
import { EASE } from "@/lib/motion"

const skillGroups = [
  {
    label: "FE",
    title: "Frontend",
    accent: "purple",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS", "Bootstrap", "Vite"],
  },
  {
    label: "BE",
    title: "Backend",
    accent: "blue",
    skills: ["Node.js", "Express.js", "REST APIs", "EJS", "JWT"],
  },
  {
    label: "DB",
    title: "Database",
    accent: "green",
    skills: ["MongoDB", "MySQL"],
  },
  {
    label: "LANG",
    title: "Languages",
    accent: "orange",
    skills: ["C++", "JavaScript", "Python", "Java (basics)"],
  },
  {
    label: "TOOLS",
    title: "Tools",
    accent: "purple",
    skills: ["Git", "GitHub", "Docker", "Vercel", "Google Cloud"],
  },
  {
    label: "CS",
    title: "Computer Science",
    accent: "blue",
    skills: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  },
] as const

const accentStyles = {
  purple: {
    icon: "bg-purple-100 dark:bg-purple-900",
    text: "text-purple-600 dark:text-purple-300",
    badge: "hover:bg-purple-100 dark:hover:bg-purple-900/50",
  },
  blue: {
    icon: "bg-blue-100 dark:bg-blue-900",
    text: "text-blue-600 dark:text-blue-300",
    badge: "hover:bg-blue-100 dark:hover:bg-blue-900/50",
  },
  green: {
    icon: "bg-green-100 dark:bg-green-900",
    text: "text-green-600 dark:text-green-300",
    badge: "hover:bg-green-100 dark:hover:bg-green-900/50",
  },
  orange: {
    icon: "bg-orange-100 dark:bg-orange-900",
    text: "text-orange-600 dark:text-orange-300",
    badge: "hover:bg-orange-100 dark:hover:bg-orange-900/50",
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: index * 0.06,
      ease: EASE,
      delayChildren: 0.15 + index * 0.06,
      staggerChildren: 0.05,
    },
  }),
}

const badgeVariants = {
  hidden: { opacity: 0, y: 8, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3, ease: EASE } },
}

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-16 py-16 px-4 bg-gray-50 dark:bg-gray-900 relative">
      <div className="container mx-auto max-w-6xl relative z-10">
        <AnimatedSection>
          <h2 className="text-3xl font-bold mb-8 text-center">Technical Skills</h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillGroups.map((group, index) => {
            const accent = accentStyles[group.accent]
            return (
              <motion.div
                key={group.title}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="h-full"
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <span
                        className={`w-12 h-8 rounded-full ${accent.icon} flex items-center justify-center mr-2`}
                      >
                        <span className={`${accent.text} text-xs font-bold`}>{group.label}</span>
                      </span>
                      {group.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-3">
                      {group.skills.map((skill) => (
                        <motion.div key={skill} variants={badgeVariants}>
                          <Badge
                            variant="secondary"
                            className={`w-full justify-center py-2 transition-colors ${accent.badge}`}
                          >
                            {skill}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
