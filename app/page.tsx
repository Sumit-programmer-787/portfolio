import fs from "node:fs"
import path from "node:path"
import Link from "next/link"
import { Github, Linkedin, ChevronRight, Download } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { EmailAddressButton, EmailIconButton } from "@/components/email-popup"
import { Navbar } from "@/components/navbar"
import { ScrollIndicator } from "@/components/scroll-indicator"
import { SmoothScroll } from "@/components/smooth-scroll"
import { HeroSection } from "@/components/hero-section"
import { ExperienceSection, type ExperienceItem } from "@/components/experience-section"
import { ProjectsSection } from "@/components/projects-section"
import { SkillsSection } from "@/components/skills-section"
import { AnimatedSection } from "@/components/animated-section"
import { MotionButton, MotionPress } from "@/components/motion-controls"
import { ParticleBackground, AnimatedGradientBackground } from "@/components/client-animations"
import type { ProjectId } from "@/components/projects/project-data"

const LINKEDIN = "https://www.linkedin.com/in/sumit-kumar-42391b353k"
const GITHUB = "https://github.com/Sumit-programmer-787"
const RESUME = "/Sumit_Kumar_Resume.pdf"

const SCREENSHOT_EXTENSIONS = ["png", "jpg", "jpeg", "webp"]

// A real screenshot dropped at /public/images/projects/<project-id>.<ext> replaces the animated visual.
function findProjectScreenshot(id: ProjectId): string | null {
  const directory = path.join(process.cwd(), "public", "images", "projects")
  for (const extension of SCREENSHOT_EXTENSIONS) {
    if (fs.existsSync(path.join(directory, `${id}.${extension}`))) {
      return `/images/projects/${id}.${extension}`
    }
  }
  return null
}

const experience: ExperienceItem[] = [
  {
    role: "Teaching Assistant",
    company: "Apna College",
    location: "Remote",
    period: "Apr 2026 - Sep 2026",
    points: [
      "Resolved 400+ student doubts in JavaScript, React.js, Node.js, Express.js and MongoDB.",
    ],
  },
  {
    role: "Open Source Contributor",
    company: "GirlScript Summer of Code",
    location: "Remote",
    period: "May 2026 - Aug 2026",
    points: ["8 pull requests merged across MedInternia, FoodGram and Peer-Learning."],
  },
]

const achievements = [
  {
    title: "Team Lead — Odoo Hackathon & EY Techathon",
    detail: "Led a 2-member team at the 24-hour Odoo Hackathon and the week-long EY Techathon.",
  },
  {
    title: "GCP Arcade Ranger (2025)",
    detail: "Completed hands-on Google Cloud Platform labs.",
  },
  {
    title: "McKinsey Forward Program",
    detail: "Certification",
  },
  {
    title: "Cisco CCNA",
    detail: "Networking, Security & Automation",
  },
  {
    title: "Cisco Cybersecurity Essentials",
    detail: "Certification",
  },
]

export default function Home() {
  const screenshots: Partial<Record<ProjectId, string | null>> = {
    quizsprint: findProjectScreenshot("quizsprint"),
    wanderlust: findProjectScreenshot("wanderlust"),
    "dpi-tool": findProjectScreenshot("dpi-tool"),
    "college-platform": findProjectScreenshot("college-platform"),
    chaiboard: findProjectScreenshot("chaiboard"),
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
      {/* Background Effects */}
      <AnimatedGradientBackground />
      <ParticleBackground />
      <ScrollIndicator />
      <SmoothScroll />

      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* About Section */}
      <section id="about" className="scroll-mt-16 py-16 px-4 bg-white dark:bg-gray-800 relative overflow-hidden">
        <div className="container mx-auto max-w-6xl relative z-10">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-8 text-center">About Me</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatedSection delay={0.05}>
              <div className="space-y-4">
                <p className="text-lg text-gray-700 dark:text-gray-300">
                  I&apos;m a B.Tech Computer Science and Engineering student at Gyan Ganga Institute of Technology and
                  Sciences, Jabalpur, expected to graduate in May 2027 with a CGPA of 7.59/10.
                </p>
                <p className="text-lg text-gray-700 dark:text-gray-300">
                  I build and deploy full-stack websites with React.js, Node.js, Express.js and MongoDB, including JWT
                  login, role-based access and a live project deployed on Vercel.
                </p>
                <p className="text-lg text-gray-700 dark:text-gray-300">
                  I&apos;m looking for Software Developer roles and internships where I can keep shipping real products
                  and learning from experienced engineers.
                </p>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <h3 className="font-semibold">B.Tech, Computer Science and Engineering</h3>
                  <p className="text-purple-600 dark:text-purple-400 text-sm">
                    Gyan Ganga Institute of Technology and Sciences, Jabalpur
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Expected May 2027 · CGPA 7.59/10</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div>
                <h3 className="text-xl font-semibold mb-4">Key Expertise</h3>
                <ul className="space-y-2">
                  <li className="flex items-start group">
                    <ChevronRight className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0 transform group-hover:translate-x-1 transition-transform duration-300" />
                    <span className="text-gray-700 dark:text-gray-300">
                      Full-Stack Web Development with React.js, Node.js, Express.js and MongoDB
                    </span>
                  </li>
                  <li className="flex items-start group">
                    <ChevronRight className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0 transform group-hover:translate-x-1 transition-transform duration-300" />
                    <span className="text-gray-700 dark:text-gray-300">
                      JWT Authentication & Role-Based Access Control
                    </span>
                  </li>
                  <li className="flex items-start group">
                    <ChevronRight className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0 transform group-hover:translate-x-1 transition-transform duration-300" />
                    <span className="text-gray-700 dark:text-gray-300">
                      REST APIs & MongoDB Aggregation Pipelines
                    </span>
                  </li>
                  <li className="flex items-start group">
                    <ChevronRight className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0 transform group-hover:translate-x-1 transition-transform duration-300" />
                    <span className="text-gray-700 dark:text-gray-300">
                      Deployment with Vercel, Docker and Google Cloud Platform
                    </span>
                  </li>
                  <li className="flex items-start group">
                    <ChevronRight className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0 transform group-hover:translate-x-1 transition-transform duration-300" />
                    <span className="text-gray-700 dark:text-gray-300">
                      Open Source Contributions — GirlScript Summer of Code 2026
                    </span>
                  </li>
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <ExperienceSection items={experience} />

      {/* Projects Section */}
      <ProjectsSection screenshots={screenshots} />

      {/* Skills Section */}
      <SkillsSection />

      {/* Achievements & Certifications */}
      <section id="achievements" className="scroll-mt-16 py-16 px-4 bg-white dark:bg-gray-800 relative">
        <div className="container mx-auto max-w-6xl relative z-10">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-8 text-center">Achievements &amp; Certifications</h2>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((item, index) => (
                <div
                  key={item.title}
                  className={`bg-gray-50 dark:bg-gray-700 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1 transition-transform duration-300 ${
                    index === 0 ? "md:col-span-2" : ""
                  }`}
                >
                  <h4 className="font-semibold">{item.title}</h4>
                  <p className="text-gray-600 dark:text-gray-400">{item.detail}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="scroll-mt-16 py-16 px-4 bg-gray-50 dark:bg-gray-900 relative">
        <div className="container mx-auto max-w-6xl relative z-10">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-8 text-center">Get In Touch</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatedSection delay={0.05}>
              <div className="space-y-6">
                <h3 className="text-xl font-semibold">Contact Information</h3>
                <div className="space-y-4">
                  <MotionPress className="flex items-center" hoverScale={1.03}>
                    <EmailAddressButton />
                  </MotionPress>
                  <MotionPress className="flex items-center" hoverScale={1.03}>
                    <Linkedin className="w-5 h-5 text-purple-600 mr-3" />
                    <a
                      href={LINKEDIN}
                      target="_blank"
                      className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                      rel="noreferrer"
                    >
                      LinkedIn Profile
                    </a>
                  </MotionPress>
                  <MotionPress className="flex items-center" hoverScale={1.03}>
                    <Github className="w-5 h-5 text-purple-600 mr-3" />
                    <a
                      href={GITHUB}
                      target="_blank"
                      className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                      rel="noreferrer"
                    >
                      GitHub Profile
                    </a>
                  </MotionPress>
                </div>
                <div className="pt-4">
                  <p className="text-gray-700 dark:text-gray-300">
                    I&apos;m always open to discussing new projects, internships or software developer opportunities.
                    Feel free to reach out!
                  </p>
                </div>
                <MotionButton asChild variant="secondary" className="relative overflow-hidden group">
                  <a href={RESUME} download="Sumit_Kumar_Resume.pdf">
                    <Download className="w-4 h-4" />
                    <span className="relative z-10">Download Resume</span>
                    <span className="absolute inset-0 bg-purple-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
                  </a>
                </MotionButton>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
                <ContactForm />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-800 dark:bg-gray-950 text-white relative">
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h2 className="text-xl font-bold">Sumit Kumar</h2>
              <p className="text-gray-400">Full Stack Developer</p>
            </div>
            <div className="flex gap-4">
              <MotionPress lift>
                <Link
                  href={LINKEDIN}
                  target="_blank"
                  aria-label="LinkedIn"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </Link>
              </MotionPress>
              <MotionPress lift>
                <Link
                  href={GITHUB}
                  target="_blank"
                  aria-label="GitHub"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Github className="w-5 h-5" />
                </Link>
              </MotionPress>
              <MotionPress lift>
                <EmailIconButton className="text-gray-400 hover:text-white transition-colors" />
              </MotionPress>
            </div>
          </div>
          <div className="mt-6 text-center text-gray-400 text-sm">
            <p>© {new Date().getFullYear()} Sumit Kumar. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
