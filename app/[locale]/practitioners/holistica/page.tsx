"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { Sparkles, Clock, DollarSign, BookMarked, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cursos } from "@/lib/data"
import { COLORES_LINEA } from "@/lib/types"
import { cn } from "@/lib/utils"
import { useTranslations } from "next-intl"

const linea = "mindfulness" as const
const color = COLORES_LINEA[linea]
const filtered = cursos.filter((c) => c.linea === linea)

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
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

export default function HolisticaPage() {
  const t = useTranslations("practitioners")
  const tc = useTranslations("cursos")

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
                className="px-4 py-1.5 text-sm rounded-full"
                style={{ borderColor: `${color.primary}40`, background: `${color.primary}10`, color: color.primary }}
              >
                <Sparkles className="size-3.5 mr-1.5" />
                Línea Holística
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight"
            >
              <span style={{ color: color.primary }}>{t("holisticaTitle")}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-6 text-lg text-zinc-400 max-w-3xl mx-auto leading-relaxed"
            >
              {t("cursosDisponibles")}
            </motion.p>
          </div>
        </section>

        <section className="relative px-4 pb-32">
          <div className="max-w-6xl mx-auto">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((curso) => (
                <motion.div key={curso.id} variants={itemVariants}>
                  <Link href={`/cursos/${curso.id}`} className="block h-full group">
                    <GlassCard
                      className={cn(
                        "h-full transition-all duration-500 hover:border-white/20 hover:bg-white/[0.08]",
                      )}
                    >
                      <div className="flex flex-col h-full">
                        <Badge
                          className="self-start mb-3 border-0 text-xs font-medium"
                          style={{ background: `${color.primary}20`, color: color.primary }}
                        >
                          {curso.type === "avanzada" ? tc("avanzada") : tc("permanente")}
                        </Badge>

                        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-200 transition-colors">
                          {tc(`data.${curso.id}.title`)}
                        </h3>

                        <p className="text-sm text-zinc-400 mb-4 line-clamp-3">{tc(`data.${curso.id}.description`)}</p>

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

                          <div className="flex items-center justify-between gap-3 pt-2">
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
                                    width: `${100 - Math.round((curso.cupo.disponibles / curso.cupo.total) * 100)}%`,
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
                      </div>
                    </GlassCard>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="relative px-4 pb-32">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative rounded-3xl overflow-hidden border border-white/10 p-12"
              style={{ background: `${color.primary}08` }}
            >
              <h2 className="text-3xl font-bold text-white mb-4">¿Listo para facilitar?</h2>
              <p className="text-zinc-400 max-w-lg mx-auto mb-8">
                Inscríbete en el programa de Facilitador Holístico Cuántico y expande tu conciencia.
              </p>
              <Button
                asChild
                size="lg"
                className="h-12 px-10 text-base rounded-xl text-white border-0"
                style={{ background: color.primary }}
              >
                <Link href="/auth/register">
                  {t("inscribirse")} <ArrowRight className="ml-1 size-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  )
}
