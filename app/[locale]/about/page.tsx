"use client"

import { motion } from "motion/react"
import { BookOpen, Users, Sparkles, Target, Eye, Award, MapPin, GraduationCap, ChevronRight } from "lucide-react"
import Aurora from "@/components/Aurora"
import { COLORES_LINEA } from "@/lib/types"
import { cn } from "@/lib/utils"
import { useTranslations } from "next-intl"

const LINEA_COLORS: Record<string, "info" | "gestion" | "mindfulness"> = {
  info: "info",
  gestion: "gestion",
  mindfulness: "mindfulness",
}

function GlassCard({ children, className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6",
        "shadow-[0_8px_32px_rgba(0,0,0,0.4)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export default function AboutPage() {
  const t = useTranslations("about")
  const ti = useTranslations("instructores")
  const tnav = useTranslations("nav")

  const PHASES = [
    {
      title: t("fase1"),
      period: "2025",
      description: t("fase1Desc"),
      linea: "info",
      items: t("fase1Items") as string[],
    },
    {
      title: t("fase2"),
      period: "2026",
      description: t("fase2Desc"),
      linea: "gestion",
      items: t("fase2Items") as string[],
    },
    {
      title: t("fase3"),
      period: "2027",
      description: t("fase3Desc"),
      linea: "mindfulness",
      items: t("fase3Items") as string[],
    },
    {
      title: t("fase4"),
      period: "2028",
      description: t("fase4Desc"),
      linea: "info",
      items: t("fase4Items") as string[],
    },
  ]

  const MISSION_VISION = [
    {
      icon: Target,
      title: t("misionTitle"),
      text: t("misionDesc"),
      color: "info" as const,
    },
    {
      icon: Eye,
      title: t("visionTitle"),
      text: t("visionDesc"),
      color: "gestion" as const,
    },
  ]

  const STATS = [
    { value: "11", label: t("statsCursos"), icon: BookOpen, color: COLORES_LINEA.info },
    { value: "3", label: t("statsLineas"), icon: Sparkles, color: COLORES_LINEA.mindfulness },
    { value: "100%", label: t("statsCertificacion"), icon: Award, color: COLORES_LINEA.gestion },
  ]

  const INSTRUCTOR_KEYS = ["maria", "carlos", "laura", "andres", "roberto", "ana", "sergio", "rebeca"] as const

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 w-full h-full z-0">
        <Aurora colorStops={["#3b82f6", "#14b8a6", "#8b5cf6"]} amplitude={1.2} blend={0.6} speed={0.8} />
      </div>

      <main className="relative z-10">
        {/* Hero */}
        <section className="relative min-h-[60vh] flex items-center justify-center px-4 pt-32 pb-20">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-teal-400 to-purple-400">
                {t("title")}
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-6 text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed"
            >
              {t("heroDesc")}
            </motion.p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="relative px-4 py-16 md:py-24">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            {MISSION_VISION.map((item, i) => {
              const color = COLORES_LINEA[item.color]
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                >
                  <GlassCard className="relative h-full overflow-hidden group">
                    <div
                      className="absolute top-0 left-0 right-0 h-[2px] rounded-full"
                      style={{ background: `linear-gradient(90deg, transparent, ${color.primary}, transparent)` }}
                    />
                    <div
                      className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5 border border-white/10"
                      style={{ background: `${color.primary}15` }}
                    >
                      <Icon className="size-7" style={{ color: color.primary }} />
                    </div>
                    <h3 className="text-2xl font-semibold text-white mb-3">{item.title}</h3>
                    <p className="text-zinc-400 leading-relaxed">{item.text}</p>
                  </GlassCard>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* Stats */}
        <section className="relative px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {STATS.map((stat, i) => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.6, delay: i * 0.15 }}
                    className="text-center"
                  >
                    <div
                      className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 border border-white/10 mx-auto"
                      style={{ background: `${stat.color.primary}15` }}
                    >
                      <Icon className="size-8" style={{ color: stat.color.primary }} />
                    </div>
                    <div className="text-5xl md:text-6xl font-bold text-white mb-2">{stat.value}</div>
                    <p className="text-zinc-400 text-sm uppercase tracking-widest">{stat.label}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Timeline / Phases */}
        <section className="relative px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight">{t("timelineTitle")}</h2>
              <p className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto">
                {t("timelineSubtitle")}
              </p>
            </motion.div>

            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-teal-500 to-purple-500 hidden md:block" />

              <div className="space-y-8">
                {PHASES.map((phase, i) => {
                  const colorKey = LINEA_COLORS[phase.linea]
                  const color = COLORES_LINEA[colorKey]
                  const dotColors = ["#3b82f6", "#14b8a6", "#8b5cf6", "#3b82f6"]
                  return (
                    <motion.div
                      key={phase.title}
                      initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 0.6, delay: i * 0.15 }}
                    >
                      <GlassCard className="relative md:ml-16">
                        <div className="hidden md:flex absolute -left-16 top-6 items-center justify-center">
                          <div
                            className="w-4 h-4 rounded-full ring-4 ring-black"
                            style={{ backgroundColor: dotColors[i] }}
                          />
                        </div>

                        <div className="flex items-center gap-3 mb-4">
                          <div
                            className="flex md:hidden w-4 h-4 rounded-full shrink-0"
                            style={{ backgroundColor: dotColors[i] }}
                          />
                          <div>
                            <h3 className="text-xl font-semibold text-white">{phase.title}</h3>
                            <span className="text-sm" style={{ color: dotColors[i] }}>
                              {phase.period}
                            </span>
                          </div>
                        </div>

                        <p className="text-zinc-400 mb-4 leading-relaxed">{phase.description}</p>

                        <ul className="space-y-2">
                          {phase.items.map((item) => (
                            <li key={item} className="flex items-center gap-2 text-sm text-zinc-300">
                              <ChevronRight className="size-3.5 shrink-0" style={{ color: dotColors[i] }} />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </GlassCard>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Instructors */}
        <section className="relative px-4 py-16 md:py-24">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                {t("instructores")}
              </h2>
              <p className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto">
                {t("instructoresSubtitle")}
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {INSTRUCTOR_KEYS.map((key, i) => {
                const linea = ti(`${key}.linea`)
                const color = COLORES_LINEA[LINEA_COLORS[linea]]
                return (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <GlassCard className="text-center group hover:border-white/20 transition-all duration-500">
                      <div
                        className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center border-2"
                        style={{ borderColor: `${color.primary}40`, background: `${color.primary}15` }}
                      >
                        <GraduationCap className="size-8" style={{ color: color.primary }} />
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-1">{ti(`${key}.name`)}</h3>
                      <p className="text-sm" style={{ color: color.primary }}>
                        {tnav(linea)}
                      </p>
                    </GlassCard>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
