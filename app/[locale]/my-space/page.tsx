"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import {
  BookOpen,
  Award,
  ChevronRight,
  Download,
  Clock,
  BarChart3,
  CheckCircle2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { cursos, credencialesEjemplo } from "@/lib/data"
import { COLORES_LINEA, NOMBRES_LINEA } from "@/lib/types"

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

const enrolledCursos = cursos.slice(0, 4).map((c) => ({
  ...c,
  progress: Math.floor(Math.random() * 101),
}))

export default function MySpacePage() {
  const t = useTranslations("mySpace")
  const tc = useTranslations("cursos")
  const ti = useTranslations("instructores")

  const recentActivity = [
    { icon: CheckCircle2, text: t("actividades.items.0.text"), time: t("actividades.items.0.time"), color: "text-emerald-400" },
    { icon: Award, text: t("actividades.items.1.text"), time: t("actividades.items.1.time"), color: "text-yellow-400" },
    { icon: BookOpen, text: t("actividades.items.2.text"), time: t("actividades.items.2.time"), color: "text-blue-400" },
    { icon: Award, text: t("actividades.items.3.text"), time: t("actividades.items.3.time"), color: "text-purple-400" },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-10"
        >
          <Avatar className="size-16 border-2 border-white/20">
            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-2xl font-bold text-white">
              R
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-3xl font-bold">{t("bienvenido")}</h1>
            <p className="text-zinc-400 mt-1">Continúa tu aprendizaje donde lo dejaste</p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <motion.div variants={stagger} initial="hidden" animate="show">
              <motion.div variants={fadeUp}>
                <Card className="border-white/10 bg-white/5 backdrop-blur-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <BarChart3 className="size-5 text-blue-400" />
                      {t("progresoGeneral")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <Progress value={60} className="h-3 bg-white/10" />
                      </div>
                      <span className="text-2xl font-bold text-white shrink-0">60%</span>
                    </div>
                    <p className="text-sm text-zinc-500 mt-2">
                      Has completado el 60% de tu plan de estudios
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>

            <div>
              <motion.div
                variants={stagger}
                initial="hidden"
                animate="show"
                className="flex items-center justify-between mb-4"
              >
                <motion.h2 variants={fadeUp} className="text-xl font-semibold flex items-center gap-2">
                  <BookOpen className="size-5 text-teal-400" />
                  {t("misCursos")}
                </motion.h2>
                <motion.div variants={fadeUp}>
                  <Button asChild variant="ghost" size="sm" className="text-zinc-400 hover:text-white">
                    <Link href="/cursos">
                      Explorar m&aacute;s <ChevronRight className="size-3.5" />
                    </Link>
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div
                variants={stagger}
                initial="hidden"
                animate="show"
                className="grid sm:grid-cols-2 gap-4"
              >
                {enrolledCursos.map((curso) => {
                  const color = COLORES_LINEA[curso.linea]
                  return (
                    <motion.div key={curso.id} variants={fadeUp}>
                      <Link href={`/my-space/cursos/${curso.id}`} className="block group">
                        <Card className="border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/[0.08] transition-all duration-300 h-full">
                          <CardContent className="p-5 flex flex-col h-full">
                            <div className="flex items-start justify-between mb-3">
                              <Badge
                                className="border-0 text-xs font-medium"
                                style={{ background: `${color.primary}20`, color: color.primary }}
                              >
                                {NOMBRES_LINEA[curso.linea]}
                              </Badge>
                              <span className="text-xs text-zinc-500">{curso.progress}%</span>
                            </div>
                            <h3 className="font-semibold text-white mb-1 group-hover:text-blue-200 transition-colors">
                              {tc("data." + curso.id + ".title")}
                            </h3>
                            <p className="text-xs text-zinc-500 mb-4 flex items-center gap-1">
                              <Clock className="size-3" />
                              {curso.duration}
                            </p>
                            <div className="mt-auto">
                              <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden mb-3">
                                <div
                                  className="h-full rounded-full transition-all duration-700"
                                  style={{
                                    width: `${curso.progress}%`,
                                    background: `linear-gradient(90deg, ${color.primary}, ${color.primary}88)`,
                                  }}
                                />
                              </div>
                              <Button
                                size="sm"
                                className="w-full text-xs h-8 rounded-lg"
                                style={{ background: color.primary, color: "#fff" }}
                              >
                                {t("continuar")}
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    </motion.div>
                  )
                })}
              </motion.div>
            </div>

            <div>
              <motion.div
                variants={stagger}
                initial="hidden"
                animate="show"
                className="flex items-center justify-between mb-4"
              >
                <motion.h2 variants={fadeUp} className="text-xl font-semibold flex items-center gap-2">
                  <Award className="size-5 text-yellow-400" />
                  {t("credenciales")}
                </motion.h2>
                <motion.div variants={fadeUp}>
                  <Button asChild variant="ghost" size="sm" className="text-zinc-400 hover:text-white">
                    <Link href="/my-space/credenciales">
                      Ver todas <ChevronRight className="size-3.5" />
                    </Link>
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-2">
                {credencialesEjemplo.map((cred) => {
                  const curso = cursos.find((c) => c.id === cred.course_id)
                  return (
                    <motion.div
                      key={cred.id}
                      variants={fadeUp}
                      className="flex items-center justify-between p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl"
                    >
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                          <Award className="size-5 text-yellow-400" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{curso?.title ?? cred.course_id}</p>
                          <p className="text-xs text-zinc-500">{cred.credential_code}</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-zinc-400 hover:text-white"
                        onClick={() => alert("Descargando credencial...")}
                      >
                        <Download className="size-4" />
                      </Button>
                    </motion.div>
                  )
                })}
              </motion.div>
            </div>
          </div>

          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card className="border-white/10 bg-white/5 backdrop-blur-xl sticky top-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Clock className="size-5 text-zinc-400" />
                    {t("actividadReciente")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentActivity.map((item, i) => {
                    const Icon = item.icon
                    return (
                      <div key={i} className="flex gap-3">
                        <div className={`mt-0.5 ${item.color}`}>
                          <Icon className="size-4" />
                        </div>
                        <div>
                          <p className="text-sm text-zinc-300">{item.text}</p>
                          <p className="text-xs text-zinc-600 mt-0.5">{item.time}</p>
                        </div>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
