"use client"

import { notFound } from "next/navigation"
import Link from "next/link"
import { motion } from "motion/react"
import { ArrowLeft, Check, Clock, User, BarChart3, BookOpen, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { cursos } from "@/lib/data"
import { COLORES_LINEA, NOMBRES_LINEA } from "@/lib/types"
import { cn } from "@/lib/utils"
import { useTranslations } from "next-intl"

export default function CursoDetailPage({ params }: { params: { id: string } }) {
  const t = useTranslations("cursos")
  const curso = cursos.find((c) => c.id === params.id)

  if (!curso) {
    notFound()
  }

  const color = COLORES_LINEA[curso.linea]
  const nombreLinea = NOMBRES_LINEA[curso.linea]
  const pct = Math.round((curso.cupo.disponibles / curso.cupo.total) * 100)
  const isLow = curso.cupo.disponibles < 5

  const relacionados = cursos.filter((c) => c.linea === curso.linea && c.id !== curso.id).slice(0, 3)

  return (
    <div className="min-h-screen bg-black text-white pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-4">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/cursos"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="size-4" />
            {t("volver")}
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Badge
                className="mb-4 border-0 text-sm font-medium px-3 py-1"
                style={{ background: `${color.primary}20`, color: color.primary }}
              >
                {nombreLinea}
              </Badge>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                {t(`data.${curso.id}.title`)}
              </h1>

              <p className="text-lg text-zinc-400 leading-relaxed">
                {t(`data.${curso.id}.description`)}
              </p>
            </motion.div>

            {/* Instructor & meta row */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="flex flex-wrap items-center gap-5 text-sm text-zinc-400"
            >
              <span className="flex items-center gap-2">
                <User className="size-4 text-zinc-500" />
                {curso.instructor}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="size-4 text-zinc-500" />
                {curso.duration}
              </span>
              <span className="flex items-center gap-2">
                <BarChart3 className="size-4 text-zinc-500" />
                {curso.hours} {t("horas")} · {curso.modules} {t("modulos")}
              </span>
              <span className="flex items-center gap-2">
                <BookOpen className="size-4 text-zinc-500" />
                {curso.type === "permanente" ? t("permanente") : t("avanzada")}
              </span>
            </motion.div>

            {/* Syllabus */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h2 className="text-xl font-semibold mb-4 text-white">Temario del Curso</h2>
              <div className="space-y-3">
                {curso.syllabus.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.03] border border-white/5"
                  >
                    <span
                      className="mt-0.5 flex items-center justify-center size-5 rounded-full shrink-0"
                      style={{ background: `${color.primary}20` }}
                    >
                      <Check className="size-3" style={{ color: color.primary }} />
                    </span>
                    <span className="text-sm text-zinc-300">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-6"
          >
            {/* Price card */}
            <Card className="border-white/10 bg-white/[0.04] backdrop-blur-xl sticky top-28">
              <div
                className="absolute top-0 left-0 right-0 h-[2px] rounded-full"
                style={{ background: `linear-gradient(90deg, transparent, ${color.primary}, transparent)` }}
              />
              <CardContent className="p-6 space-y-5">
                {/* Price */}
                <div>
                  <p className="text-xs text-zinc-500 mb-1 uppercase tracking-wider">Precio</p>
                  <p className="text-3xl font-bold" style={{ color: color.primary }}>
                    ${curso.price}
                    <span className="text-zinc-500 text-base font-normal ml-1">USD</span>
                  </p>
                </div>

                {/* Cupo */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className={cn("text-zinc-500", isLow && "text-red-400 font-medium")}>
                      {curso.cupo.disponibles} {t("cupos")} {t("disponibles")}
                    </span>
                    <span className="text-zinc-600">{curso.cupo.total} total</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-700",
                        isLow && "bg-red-500",
                      )}
                      style={
                        !isLow
                          ? {
                              width: `${100 - pct}%`,
                              background: `linear-gradient(90deg, ${color.primary}, ${color.primary}88)`,
                            }
                          : { width: `${100 - pct}%` }
                      }
                    />
                  </div>
                </div>

                {/* CTA */}
                <Button
                  asChild
                  className="w-full h-11 text-sm font-semibold rounded-xl"
                  style={{ background: color.primary, color: "#fff" }}
                >
                  <Link href="/auth/register">
                    {t("inscribirme")}
                    <ChevronRight className="size-4 ml-1" />
                  </Link>
                </Button>

                <p className="text-xs text-center text-zinc-600">
                  Acceso inmediato al LMS · Certificación incluida
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Related courses */}
        {relacionados.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-20"
          >
            <h2 className="text-2xl font-bold mb-8 text-white">
              {t("relacionados")} en{" "}
              <span style={{ color: color.primary }}>{nombreLinea}</span>
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relacionados.map((rel, i) => {
                const relColor = COLORES_LINEA[rel.linea]
                return (
                  <motion.div
                    key={rel.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 * i }}
                  >
                    <Link href={`/cursos/${rel.id}`} className="block h-full group">
                      <Card className="h-full border-white/10 bg-white/[0.04] backdrop-blur-xl overflow-hidden transition-all duration-500 hover:border-white/20 hover:bg-white/[0.08]">
                        <CardContent className="p-5 flex flex-col h-full">
                          <h3 className="text-base font-semibold text-white mb-2 group-hover:text-blue-200 transition-colors line-clamp-2">
                            {t(`data.${rel.id}.title`)}
                          </h3>
                          <p className="text-xs text-zinc-400 line-clamp-2 mb-3 flex-1">
                            {t(`data.${rel.id}.description`)}
                          </p>
                          <div className="flex items-center gap-3 text-xs text-zinc-500">
                            <span className="flex items-center gap-1">
                              <Clock className="size-3" />
                              {rel.duration}
                            </span>
                            <span className="flex items-center gap-1">
                              <BarChart3 className="size-3" />
                              {rel.hours}{t("horas")}
                            </span>
                          </div>
                          <div className="mt-3 pt-3 border-t border-white/5">
                            <span
                              className="text-xs font-medium inline-flex items-center gap-1 transition-colors"
                              style={{ color: relColor.primary }}
                            >
                              {t("verCurso")} <ChevronRight className="size-3" />
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  )
}
