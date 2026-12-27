import type { ComponentType } from "react"
import type { IconType } from "react-icons"
import {
  Activity,
  BellRing,
  Database,
  Filter,
  KeyRound,
  PencilLine,
  MessageCircle,
  PlusCircle,
  Printer,
  Radar,
  ShieldCheck,
  Smartphone,
  Trophy,
} from "lucide-react"
import {
  SiDocker,
  SiEjs,
  SiExpress,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiRedis,
  SiSocketdotio,
  SiVite,
} from "react-icons/si"

type IconComponent = ComponentType<{ className?: string }>

// react-icons types its components as returning ReactNode, which React 18 JSX types reject.
const icon = (Icon: IconType) => Icon as unknown as IconComponent

export type ProjectId = "quizsprint" | "wanderlust" | "dpi-tool" | "college-platform" | "chaiboard"

export interface ProjectFeature {
  icon: IconComponent
  label: string
  inProgress?: boolean
}

export interface ProjectTech {
  name: string
  icon: IconComponent
  iconClass: string
}

export interface Project {
  id: ProjectId
  title: string
  status: { label: "Live" | "Ongoing"; tone: "live" | "ongoing" }
  problem: string
  features: ProjectFeature[]
  tech: ProjectTech[]
  live?: string
  code?: string
}

const tech = {
  javascript: { name: "JavaScript", icon: icon(SiJavascript), iconClass: "text-[#B59B00] dark:text-[#F7DF1E]" },
  vite: { name: "Vite", icon: icon(SiVite), iconClass: "text-[#646CFF]" },
  react: { name: "React.js", icon: icon(SiReact), iconClass: "text-[#0891B2] dark:text-[#61DAFB]" },
  node: { name: "Node.js", icon: icon(SiNodedotjs), iconClass: "text-[#2F7A38] dark:text-[#68A063]" },
  express: { name: "Express.js", icon: icon(SiExpress), iconClass: "text-gray-900 dark:text-gray-100" },
  mongodb: { name: "MongoDB", icon: icon(SiMongodb), iconClass: "text-[#2F7A38] dark:text-[#47A248]" },
  jwt: { name: "JWT", icon: icon(SiJsonwebtokens), iconClass: "text-gray-900 dark:text-gray-100" },
  ejs: { name: "EJS", icon: icon(SiEjs), iconClass: "text-[#7E9A2E] dark:text-[#B4CA65]" },
  python: { name: "Python", icon: icon(SiPython), iconClass: "text-[#3776AB] dark:text-[#5CA8D8]" },
  scapy: { name: "Scapy", icon: Radar, iconClass: "text-purple-600 dark:text-purple-400" },
  socketio: { name: "Socket.IO", icon: icon(SiSocketdotio), iconClass: "text-gray-900 dark:text-gray-100" },
  redis: { name: "Redis", icon: icon(SiRedis), iconClass: "text-[#DC382D] dark:text-[#FF5A4F]" },
  docker: { name: "Docker", icon: icon(SiDocker), iconClass: "text-[#2496ED]" },
} satisfies Record<string, ProjectTech>

export const projects: Project[] = [
  {
    id: "quizsprint",
    title: "QuizSprint",
    status: { label: "Live", tone: "live" },
    problem:
      "Hosting timed quizzes online needs controlled access and a leaderboard that stays the same for every player.",
    features: [
      { icon: KeyRound, label: "JWT login" },
      { icon: ShieldCheck, label: "Admin and user roles" },
      { icon: Trophy, label: "Live leaderboard" },
    ],
    tech: [tech.react, tech.node, tech.express, tech.mongodb, tech.jwt],
    live: "https://quiz-app-jcd4.vercel.app/",
    code: "https://github.com/Sumit-programmer-787/quiz-app",
  },
  {
    id: "wanderlust",
    title: "Wanderlust",
    status: { label: "Ongoing", tone: "ongoing" },
    problem:
      "Property listings only stay useful when hosts can add, update and remove them without touching the database.",
    features: [
      { icon: PlusCircle, label: "Create and view listings" },
      { icon: PencilLine, label: "Edit and delete listings" },
      { icon: Database, label: "MongoDB storage" },
    ],
    tech: [tech.node, tech.express, tech.mongodb, tech.ejs],
    live: "https://wanderlust-e8a5.onrender.com",
    code: "https://github.com/Sumit-programmer-787/Wanderlust",
  },
  {
    id: "dpi-tool",
    title: "Deep Packet Inspection Tool",
    status: { label: "Ongoing", tone: "ongoing" },
    problem:
      "Live network traffic is hard to read, and suspicious patterns are easy to miss before they can be acted on.",
    features: [
      { icon: Activity, label: "Live traffic capture", inProgress: true },
      { icon: Filter, label: "Rule-based detection", inProgress: true },
      { icon: BellRing, label: "Instant alerts", inProgress: true },
    ],
    tech: [
      tech.python,
      tech.scapy,
      tech.node,
      tech.socketio,
      tech.redis,
      tech.react,
      tech.docker,
    ],
    code: "https://github.com/Sumit-programmer-787/dpi-project",
  },
  {
    id: "college-platform",
    title: "College Platform",
    status: { label: "Live", tone: "live" },
    // Add a one-line description, features and tech here.
    problem: "",
    features: [],
    tech: [],
    live: "https://college-platform-iota-nine.vercel.app/",
    // This repository must be public, or visitors will get a 404.
    code: "https://github.com/Sumit-programmer-787/College-Platform",
  },
  {
    id: "chaiboard",
    title: "ChaiBoard",
    status: { label: "Live", tone: "live" },
    problem:
      "Independent cafés need their menu to stay the same across customer, counter, kitchen and WhatsApp copies.",
    features: [
      { icon: Smartphone, label: "Digital menu that hides sold-out items" },
      { icon: Printer, label: "Printable counter menu and kitchen prep sheet" },
      { icon: MessageCircle, label: "WhatsApp daily update as an image" },
    ],
    tech: [tech.react, tech.javascript, tech.vite, tech.node],
    live: "https://chaiboard.vercel.app/",
    code: "https://github.com/Sumit-programmer-787/cafe-launch-kit",
  },
]
