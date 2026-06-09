"use client"

import { useMemo, useRef } from "react"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { motion, useInView } from "motion/react"
import { BookOpen, Users, Sparkles, BookMarked, Clock, DollarSign, Star, ChevronRight, ArrowRight } from "lucide-react"
import Aurora from "@/components/Aurora"
import RotatingText from "@/components/RotatingText"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { cursos, testimonios } from "@/lib/data"
import { COLORES_LINEA } from "@/lib/types"
import { cn } from "@/lib/utils"

const TRUST_ITEMS = ["ISO 15489", "SECI", "OAIS", "GDPR", "Blockchain"]

const TESTIMONIAL_KEYS = ["carmen", "jose", "ana"]

function CountUp({ value, suffix = "", decimals = 0 }: { value: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  const display = useMemo(() => {
    if (!isInView) return "0" + suffix
    return value.toLocaleString("es-ES", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix
  }, [isInView, value, suffix, decimals])

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  )
}

function SectionHeading({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight">{children}</h2>
      {sub && <p className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto">{sub}</p>}
    </motion.div>
  )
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

export default function HomePage() {
  const t = useTranslations("hero")
  const tc = useTranslations("cursos")
  const tl = useTranslations("lineas")
  const ts = useTranslations("stats")
  const tt = useTranslations("testimonios")
  const tcta = useTranslations("cta")

  const LINEAS = [
    {
      id: "info" as const,
      icon: BookOpen,
      title: tl("infoTitle"),
      description: tl("infoDesc"),
    },
    {
      id: "gestion" as const,
      icon: Users,
      title: tl("gestionTitle"),
      description: tl("gestionDesc"),
    },
    {
      id: "mindfulness" as const,
      icon: Sparkles,
      title: tl("mindfulnessTitle"),
      description: tl("mindfulnessDesc"),
    },
  ]

  const featuredCursos = cursos.filter((c) => c.featured)

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 w-full h-full z-0">
        <Aurora
          colorStops={["#3b82f6", "#14b8a6", "#8b5cf6"]}
          amplitude={1.5}
          blend={0.7}
          speed={1.0}
        />
      </div>

      <main className="relative z-10">
        {/* ───────── Hero ───────── */}
        <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-32 pb-20 overflow-hidden">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-6"
            >
              <Badge
                variant="outline"
                className="px-4 py-1.5 text-sm border-white/20 bg-white/5 text-zinc-300 rounded-full"
              >
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse mr-2" />
                {t("badge")}
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight"
            >
              <span className="text-white">{t("title")}</span>
              <br />
              <span className="inline-flex items-center gap-2 flex-wrap justify-center">
                <RotatingText
                  /* @ts-expect-error */
                  texts={t("rotatingWords") as unknown as string[]}
                  mainClassName="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-teal-400 to-purple-400"
                  splitBy="characters"
                  staggerDuration={0.03}
                  rotationInterval={3000}
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-6 text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed"
            >
              {t("subtitle")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button asChild size="lg" className="h-12 px-8 text-base bg-white text-black hover:bg-zinc-200 rounded-xl">
                <Link href="/cursos">
                  {t("explorar")} <ArrowRight className="ml-1 size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 px-8 text-base border-white/20 text-white hover:bg-white/10 rounded-xl"
              >
                <Link href="/cursos?linea=info">{t("verProgramas")}</Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="mt-16"
            >
              <p className="text-xs uppercase tracking-widest text-zinc-500 mb-4">{t("trustLabel")}</p>
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                {TRUST_ITEMS.map((item) => (
                  <span key={item} className="text-sm font-mono text-zinc-500 tracking-wider">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ───────── Research Lines ───────── */}
        <section className="relative px-4 py-24 md:py-32">
          <div className="max-w-6xl mx-auto">
            <SectionHeading sub={tl("subtitle")}>
              {tl("title")}
            </SectionHeading>

            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {LINEAS.map((linea, i) => {
                const color = COLORES_LINEA[linea.id]
                const Icon = linea.icon
                return (
                  <motion.div
                    key={linea.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, delay: i * 0.15 }}
                  >
                    <Link href={`/cursos?linea=${linea.id}`} className="block group h-full">
                      <GlassCard
                        className={cn(
                          "relative h-full overflow-hidden transition-all duration-500",
                          "hover:border-white/20 hover:bg-white/[0.08]",
                        )}
                      >
                        <div
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                          style={{
                            background: `radial-gradient(600px circle at 50% 0%, ${color.primary}15, transparent 60%)`,
                          }}
                        />
                        <div
                          className="absolute top-0 left-0 right-0 h-[2px] rounded-full"
                          style={{ background: `linear-gradient(90deg, transparent, ${color.primary}, transparent)` }}
                        />
                        <div className="relative z-10">
                          <div
                            className={cn(
                              "inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5",
                              "border border-white/10",
                            )}
                            style={{ background: `${color.primary}15` }}
                          >
                            <Icon className="size-7" style={{ color: color.primary }} />
                          </div>
                          <h3 className="text-xl font-semibold text-white mb-3">{linea.title}</h3>
                          <p className="text-sm text-zinc-400 leading-relaxed">{linea.description}</p>
                          <div className="mt-5 flex items-center gap-1 text-sm font-medium transition-colors" style={{ color: color.primary }}>
                            {tl("explorar")} <ChevronRight className="size-3.5" />
                          </div>
                        </div>
                      </GlassCard>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ───────── Featured Courses ───────── */}
        <section className="relative px-4 py-24 md:py-32">
          <div className="max-w-6xl mx-auto">
            <SectionHeading sub={tc("subtitle")}>
              {tc("title")}
            </SectionHeading>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCursos.map((curso, i) => {
                const color = COLORES_LINEA[curso.linea]
                const pct = Math.round((curso.cupo.disponibles / curso.cupo.total) * 100)
                return (
                  <motion.div
                    key={curso.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <Link href={`/cursos/${curso.id}`} className="block h-full group">
                      <Card
                        className={cn(
                          "relative h-full border-white/10 bg-white/[0.04] backdrop-blur-xl overflow-hidden",
                          "transition-all duration-500 hover:border-white/20 hover:bg-white/[0.08]",
                        )}
                      >
                        <CardContent className="p-6 flex flex-col h-full">
                          <Badge
                            className="self-start mb-3 border-0 text-xs font-medium"
                            style={{ background: `${color.primary}20`, color: color.primary }}
                          >
                            {tl(curso.linea + "Title")}
                          </Badge>

                          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-200 transition-colors">
                            {tc(`data.${curso.id}.title`)}
                          </h3>

                          <p className="text-sm text-zinc-400 mb-4 line-clamp-2">{tc(`data.${curso.id}.description`)}</p>

                          <div className="mt-auto space-y-3">
                            <div className="flex items-center justify-between text-xs text-zinc-500">
                              <span className="flex items-center gap-1">
                                <BookMarked className="size-3.5" />
                                {curso.instructor}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="size-3.5" />
                                {curso.duration}
                              </span>
                              <span className="flex items-center gap-1">
                                <DollarSign className="size-3.5" />
                                ${curso.price}
                              </span>
                            </div>

                            <div className="flex items-center justify-between gap-3">
                              <div className="flex-1">
                                <div className="flex justify-between text-xs text-zinc-500 mb-1">
                                  <span>{tc("cupos")}</span>
                                  <span>
                                    {curso.cupo.disponibles}/{curso.cupo.total}
                                  </span>
                                </div>
                                <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                                  <div
                                    className="h-full rounded-full transition-all duration-700"
                                    style={{
                                      width: `${100 - pct}%`,
                                      background: `linear-gradient(90deg, ${color.primary}, ${color.primary}88)`,
                                    }}
                                  />
                                </div>
                              </div>
                              <Button
                                size="sm"
                                className="shrink-0 text-xs h-8 rounded-lg"
                                style={{ background: color.primary, color: "#fff" }}
                              >
                                {tc("verCurso")}
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                )
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-center mt-12"
            >
              <Button asChild variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 rounded-xl">
                <Link href="/cursos">
                  {tc("explorarTodos")} <ArrowRight className="ml-1 size-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* ───────── Stats ───────── */}
        <section className="relative px-4 py-24 md:py-32">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {[
                { value: 11, suffix: "", label: ts("cursos") },
                { value: 3, suffix: "", label: ts("lineas") },
                { value: 100, suffix: "%", label: ts("enfoque") },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="text-center"
                >
                  <div className="text-5xl md:text-6xl font-bold text-white mb-2">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-zinc-400 text-sm uppercase tracking-widest">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── Testimonials ───────── */}
        <section className="relative px-4 py-24 md:py-32">
          <div className="max-w-6xl mx-auto">
            <SectionHeading sub={tt("subtitle")}>
              {tt("title")}
            </SectionHeading>

            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {TESTIMONIAL_KEYS.map((key, i) => {
                const testimonio = testimonios[i]
                return (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, delay: i * 0.15 }}
                  >
                    <GlassCard className="h-full flex flex-col">
                      <div className="flex gap-1 mb-4">
                        {Array.from({ length: testimonio.rating }).map((_, j) => (
                          <Star key={j} className="size-4 fill-yellow-500 text-yellow-500" />
                        ))}
                      </div>
                      <p className="text-sm text-zinc-300 leading-relaxed flex-1">"{tt(`data.${key}.text`)}"</p>
                      <div className="mt-5 pt-4 border-t border-white/10">
                        <p className="text-sm font-semibold text-white">{tt(`data.${key}.name`)}</p>
                        <p className="text-xs text-zinc-500">{tt(`data.${key}.role`)}</p>
                      </div>
                    </GlassCard>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ───────── CTA ───────── */}
        <section className="relative px-4 py-24 md:py-32">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative rounded-3xl overflow-hidden border border-white/10"
            >
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(59,130,246,0.15), rgba(20,184,166,0.15), rgba(139,92,246,0.15))",
                }}
              />
              <div className="relative z-10 px-8 py-16 md:px-16 md:py-20 text-center">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                  {tcta("title")}
                </h2>
                <p className="text-lg text-zinc-400 max-w-xl mx-auto mb-8">
                  {tcta("subtitle")}
                </p>
                <Button
                  asChild
                  size="lg"
                  className="h-12 px-10 text-base bg-white text-black hover:bg-zinc-200 rounded-xl"
                >
                  <Link href="/auth/register">
                    {tcta("button")} <ArrowRight className="ml-1 size-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  )
}
