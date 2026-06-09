"use client"

import { useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { useTranslations } from "next-intl"
import {
  BookOpen,
  FileText,
  Headphones,
  CheckCircle2,
  Lock,
  Clock,
  Award,
  ArrowLeft,
  Play,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { cursos, moduloEjemplo } from "@/lib/data"
import { COLORES_LINEA, NOMBRES_LINEA, type Leccion } from "@/lib/types"
import { cn } from "@/lib/utils"

const typeIconMap = {
  video: BookOpen,
  texto: FileText,
  quiz: CheckCircle2,
  audio: Headphones,
} as const

const typeLabelMap = {
  video: "Video",
  texto: "Lectura",
  quiz: "Quiz",
  audio: "Audio",
} as const

const allLessons = moduloEjemplo.flatMap((m) => m.lessons)

function LessonIcon({ type, className }: { type: Leccion["type"]; className?: string }) {
  const Icon = typeIconMap[type]
  return <Icon className={cn("size-4 shrink-0", className)} />
}

export default function CourseViewPage() {
  const params = useParams()
  const curso = cursos.find((c) => c.id === params.id)
  const t = useTranslations("mySpace")
  const tc = useTranslations("cursos")

  const [selectedLesson, setSelectedLesson] = useState<Leccion | null>(null)

  if (!curso) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-4 px-4">
        <h1 className="text-2xl font-bold">{t("cursoNoEncontrado")}</h1>
        <p className="text-zinc-400">El curso que buscas no existe o ha sido removido.</p>
        <Button asChild>
          <Link href="/my-space">
            <ArrowLeft className="size-4 mr-1" />
            {t("volver")}
          </Link>
        </Button>
      </div>
    )
  }

  const color = COLORES_LINEA[curso.linea]
  const firstUnlocked =
    allLessons.find((l) => !l.locked) ?? allLessons[0]
  const displayLesson = selectedLesson ?? firstUnlocked

  const totalCompleted = allLessons.filter((l) => l.completed).length
  const cursoProgress = Math.round((totalCompleted / allLessons.length) * 100)

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="text-zinc-400 hover:text-white mb-4"
          >
            <Link href="/my-space">
              <ArrowLeft className="size-4 mr-1" />
              {t("volver")}
            </Link>
          </Button>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:w-80 shrink-0"
          >
            <div className="sticky top-8 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl overflow-hidden">
              {/* Course header in sidebar */}
              <div className="p-4 border-b border-white/10">
                <Badge
                  className="mb-2 border-0 text-xs"
                  style={{ background: `${color.primary}20`, color: color.primary }}
                >
                  {NOMBRES_LINEA[curso.linea]}
                </Badge>
                <h2 className="text-sm font-semibold text-white leading-snug">
                  {tc("data." + curso.id + ".title")}
                </h2>
                <div className="flex items-center gap-3 mt-2 text-xs text-zinc-500">
                  <span className="flex items-center gap-1">
                    <Award className="size-3" />
                    {curso.instructor}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="size-3" />
                    {curso.duration}
                  </span>
                </div>
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-zinc-500 mb-1">
                    <span>Progreso</span>
                    <span>{cursoProgress}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${cursoProgress}%`,
                        background: `linear-gradient(90deg, ${color.primary}, ${color.primary}88)`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Modules accordion */}
              <Accordion type="multiple" className="px-2">
                {moduloEjemplo.map((mod) => (
                  <AccordionItem
                    key={mod.id}
                    value={`mod-${mod.id}`}
                    className="border-white/10"
                  >
                    <AccordionTrigger className="text-xs font-medium text-zinc-300 hover:text-white py-3 px-2">
                      {mod.title}
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-0.5">
                        {mod.lessons.map((lesson) => {
                          const isSelected = displayLesson?.id === lesson.id
                          const isCompleted = lesson.completed
                          const isLocked = lesson.locked
                          return (
                            <button
                              key={lesson.id}
                              onClick={() => !isLocked && setSelectedLesson(lesson)}
                              disabled={isLocked}
                              className={cn(
                                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-200",
                                isSelected && "bg-white/10",
                                isLocked
                                  ? "opacity-40 cursor-not-allowed"
                                  : "hover:bg-white/5 cursor-pointer",
                              )}
                            >
                              <div className="relative shrink-0">
                                {isCompleted ? (
                                  <CheckCircle2 className="size-4 text-emerald-400" />
                                ) : isLocked ? (
                                  <Lock className="size-4 text-zinc-600" />
                                ) : (
                                  <LessonIcon type={lesson.type} className="text-zinc-400" />
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p
                                  className={cn(
                                    "text-xs truncate",
                                    isSelected
                                      ? "text-white font-medium"
                                      : isLocked
                                        ? "text-zinc-600"
                                        : "text-zinc-300",
                                  )}
                                >
                                  {lesson.title}
                                </p>
                                <p className="text-[10px] text-zinc-600 mt-0.5">
                                  {typeLabelMap[lesson.type]} &middot; {lesson.duration}
                                </p>
                              </div>
                              {lesson.progress != null && !isCompleted && (
                                <span className="text-[10px] text-zinc-500">{lesson.progress}%</span>
                              )}
                            </button>
                          )
                        })}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </motion.aside>

          {/* Main content */}
          <motion.main
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex-1 min-w-0"
          >
            <AnimatePresence mode="wait">
              {selectedLesson ? (
                <motion.div
                  key={selectedLesson.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="border-white/10 bg-white/5 backdrop-blur-xl">
                    <CardContent className="p-6 md:p-8">
                      <div className="flex items-center gap-2 mb-4">
                        <LessonIcon type={selectedLesson.type} className="text-blue-400 size-5" />
                        <Badge variant="outline" className="border-white/10 text-zinc-400 text-xs">
                          {typeLabelMap[selectedLesson.type]}
                        </Badge>
                        <span className="text-xs text-zinc-600">{selectedLesson.duration}</span>
                      </div>
                      <h2 className="text-2xl font-bold text-white mb-3">{selectedLesson.title}</h2>
                      <p className="text-zinc-400 mb-6">
                        {selectedLesson.type === "video" &&
                          "Contenido en video disponible. Reproduce la lección para continuar con tu aprendizaje."}
                        {selectedLesson.type === "texto" &&
                          "Material de lectura disponible. Tómate el tiempo necesario para estudiar el contenido."}
                        {selectedLesson.type === "quiz" &&
                          "Evaluación disponible. Responde las preguntas para demostrar tu comprensión del módulo."}
                        {selectedLesson.type === "audio" &&
                          "Contenido de audio disponible. Escucha la lección para aprender en cualquier momento."}
                      </p>
                      <Button
                        className="rounded-lg"
                        style={{ background: color.primary, color: "#fff" }}
                      >
                        <Play className="size-4 mr-1" />
                        {selectedLesson.completed ? "Revisar" : t("comenzar")}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ) : (
                <motion.div
                  key="welcome"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="border-white/10 bg-white/5 backdrop-blur-xl">
                    <CardContent className="p-6 md:p-8">
                      <div className="flex items-center gap-3 mb-6">
                        <div
                          className="size-12 rounded-xl flex items-center justify-center"
                          style={{ background: `${color.primary}20` }}
                        >
                          <BookOpen className="size-6" style={{ color: color.primary }} />
                        </div>
                        <div>
                          <h2 className="text-xl font-bold text-white">{t("bienvenidoCurso")}</h2>
                          <p className="text-sm text-zinc-400">
                            {t("seleccionaLeccion")}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center">
                          <p className="text-xs text-zinc-500 mb-1">Instructor</p>
                          <p className="text-sm font-medium text-white">{curso.instructor}</p>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center">
                          <p className="text-xs text-zinc-500 mb-1">Duraci&oacute;n</p>
                          <p className="text-sm font-medium text-white">{curso.duration}</p>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center">
                          <p className="text-xs text-zinc-500 mb-1">{t("lecciones")}</p>
                          <p className="text-sm font-medium text-white">{allLessons.length}</p>
                        </div>
                      </div>

                      {firstUnlocked && (
                        <Button
                          className="rounded-lg"
                          style={{ background: color.primary, color: "#fff" }}
                          onClick={() => setSelectedLesson(firstUnlocked)}
                        >
                          <Play className="size-4 mr-1" />
                          {t("comenzar")}
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.main>
        </div>
      </div>
    </div>
  )
}
