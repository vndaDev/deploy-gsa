"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { BookOpen, Users, Sparkles, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { COLORES_LINEA } from "@/lib/types"
import { cn } from "@/lib/utils"
import { useTranslations } from "next-intl"

const TRACKS = [
  {
    key: "info" as const,
    slug: "info",
    icon: BookOpen,
  },
  {
    key: "gestion" as const,
    slug: "rrhh",
    icon: Users,
  },
  {
    key: "mindfulness" as const,
    slug: "holistica",
    icon: Sparkles,
  },
]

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

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function PractitionersPage() {
  const t = useTranslations("practitioners")

  const TRACK_LABELS: Record<string, { title: string; description: string }> = {
    info: { title: t("infoTitle"), description: t("infoDesc") },
    gestion: { title: t("gestionTitle"), description: t("gestionDesc") },
    mindfulness: { title: t("holisticaTitle"), description: t("holisticaDesc") },
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <main className="relative z-10">
        <section className="relative px-4 pt-36 pb-20 overflow-hidden">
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
                Programas de Especialización
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight"
            >
              GSA{" "}
              <span className="bg-gradient-to-r from-blue-400 via-teal-400 to-purple-400 bg-clip-text text-transparent">
                {t("title")}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-4 text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto"
            >
              {t("subtitle")}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-6 text-base text-zinc-500 max-w-3xl mx-auto leading-relaxed"
            >
              {t("descripcion")}
            </motion.p>
          </div>
        </section>

        <section className="relative px-4 pb-32">
          <div className="max-w-6xl mx-auto">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid md:grid-cols-3 gap-6 lg:gap-8"
            >
              {TRACKS.map((track) => {
                const color = COLORES_LINEA[track.key]
                const Icon = track.icon
                const labels = TRACK_LABELS[track.key]
                return (
                  <motion.div key={track.key} variants={itemVariants}>
                    <Link href={`/practitioners/${track.slug}`} className="block group h-full">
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
                          <h3 className="text-xl font-semibold text-white mb-3">{labels.title}</h3>
                          <p className="text-sm text-zinc-400 leading-relaxed">{labels.description}</p>
                          <div
                            className="mt-5 flex items-center gap-1 text-sm font-medium transition-colors"
                            style={{ color: color.primary }}
                          >
                            {t("verPrograma")} <ChevronRight className="size-3.5" />
                          </div>
                        </div>
                      </GlassCard>
                    </Link>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </section>

        <section className="relative px-4 pb-32">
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
                  ¿Listo para convertirte en Practitioner?
                </h2>
                <p className="text-lg text-zinc-400 max-w-xl mx-auto mb-8">
                  Elige tu especialización y accede a formación avanzada con certificación internacional.
                </p>
                <Button
                  asChild
                  size="lg"
                  className="h-12 px-10 text-base bg-white text-black hover:bg-zinc-200 rounded-xl"
                >
                  <Link href="/auth/register">Inscríbete Ahora</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  )
}
