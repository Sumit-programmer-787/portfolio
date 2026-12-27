"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { MotionButton } from "@/components/motion-controls"
import { EASE } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { ChaiBoardVisual } from "./chaiboard-visual"
import { CollegePlatformVisual } from "./college-platform-visual"
import { DpiVisual } from "./dpi-visual"
import { QuizSprintVisual } from "./quizsprint-visual"
import { WanderlustVisual } from "./wanderlust-visual"
import type { Project, ProjectId } from "./project-data"

function ProjectVisual({ id }: { id: ProjectId }) {
  if (id === "quizsprint") return <QuizSprintVisual />
  if (id === "wanderlust") return <WanderlustVisual />
  if (id === "chaiboard") return <ChaiBoardVisual />
  if (id === "college-platform") return <CollegePlatformVisual />
  return <DpiVisual />
}

function StatusBadge({ status }: { status: Project["status"] }) {
  const isLive = status.tone === "live"
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        isLive
          ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300"
          : "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
      )}
    >
      <span className={cn("h-2 w-2 rounded-full", isLive ? "bg-green-500" : "bg-amber-500")} />
      {status.label}
    </span>
  )
}

interface ProjectCardProps {
  project: Project
  screenshot?: string | null
}

export function ProjectCard({ project, screenshot }: ProjectCardProps) {
  return (
    <motion.article
      className="overflow-hidden rounded-xl bg-white shadow-lg transition-shadow duration-300 hover:shadow-xl dark:bg-gray-800"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: EASE }}
      whileHover={{ y: -6, transition: { duration: 0.2, ease: "easeOut" } }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-blue-50 p-5 sm:p-8 lg:p-10 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
          {screenshot ? (
            <div className="relative aspect-[4/3] w-full max-w-md overflow-hidden rounded-lg shadow-md ring-1 ring-black/5">
              <Image
                src={screenshot}
                alt={`${project.title} screenshot`}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ) : (
            <ProjectVisual id={project.id} />
          )}
        </div>

        <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
          <div>
            <StatusBadge status={project.status} />
          </div>
          <h3 className="mt-3 text-2xl font-bold tracking-tight">{project.title}</h3>
          <p className="mt-2 text-pretty leading-relaxed text-gray-600 dark:text-gray-300">{project.problem}</p>

          <ul className="mt-5 space-y-2.5">
            {project.features.map(({ icon: Icon, label, inProgress }) => (
              <li
                key={label}
                className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-200"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-purple-100 text-purple-600 dark:bg-purple-900/50 dark:text-purple-300">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1 pt-0.5 leading-tight">
                  <span className="font-medium">{label}</span>
                  {inProgress && (
                    <span className="ml-2 inline-block rounded-full bg-amber-100 px-2 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-wide text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                      In progress
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
            {project.tech.map(({ name, icon: Icon, iconClass }) => (
              <li key={name}>
                <Badge
                  variant="outline"
                  className="gap-1.5 border-purple-200/70 bg-purple-50 px-2.5 py-1 text-xs font-medium text-gray-700 dark:border-purple-800/60 dark:bg-purple-900/30 dark:text-gray-200"
                >
                  <Icon className={cn("h-3.5 w-3.5", iconClass)} />
                  {name}
                </Badge>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.live && (
              <MotionButton
                asChild
                wrapperClassName="flex-1 sm:flex-none"
                className="relative w-full overflow-hidden group"
              >
                <Link href={project.live} target="_blank" rel="noreferrer">
                  <ExternalLink className="h-4 w-4" />
                  <span className="relative z-10">Live Demo</span>
                  <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                </Link>
              </MotionButton>
            )}
            {project.code && (
            <MotionButton
              asChild
              variant="outline"
              wrapperClassName="flex-1 sm:flex-none"
              className="relative w-full overflow-hidden group"
            >
              <Link href={project.code} target="_blank" rel="noreferrer">
                <Github className="h-4 w-4" />
                <span className="relative z-10">GitHub</span>
                <span className="absolute inset-0 bg-purple-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              </Link>
            </MotionButton>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}
