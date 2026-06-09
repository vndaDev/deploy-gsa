"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { Award, Download, ArrowRight, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cursos, credencialesEjemplo } from "@/lib/data"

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

export default function CredencialesPage() {
  const t = useTranslations("mySpace")
  const tc = useTranslations("cursos")

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <h1 className="text-3xl font-bold">{t("credencialesTitle")}</h1>
          <p className="text-zinc-400 mt-1">{t("credencialesDesc")}</p>
        </motion.div>

        {credencialesEjemplo.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-md mx-auto text-center py-20"
          >
            <div className="size-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-6">
              <Award className="size-10 text-zinc-600" />
            </div>
            <h2 className="text-xl font-semibold text-white mb-6">{t("sinCredenciales")}</h2>
            <Button asChild className="rounded-lg">
              <Link href="/cursos">
                <BookOpen className="size-4 mr-1" />
                {t("explorarCursos")}
                <ArrowRight className="size-4 ml-1" />
              </Link>
            </Button>
          </motion.div>
        ) : (
          <>
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {credencialesEjemplo.map((cred) => {
                const curso = cursos.find((c) => c.id === cred.course_id)
                return (
                  <motion.div key={cred.id} variants={fadeUp}>
                    <Card className="border-white/10 bg-white/5 backdrop-blur-xl h-full flex flex-col">
                      <CardContent className="p-6 flex flex-col h-full">
                        <div className="flex items-center gap-3 mb-4">
                          <div
                            className={`size-12 rounded-xl flex items-center justify-center ${
                              cred.tipo === "final"
                                ? "bg-emerald-500/20"
                                : "bg-yellow-500/20"
                            }`}
                          >
                            <Award
                              className={`size-6 ${
                                cred.tipo === "final" ? "text-emerald-400" : "text-yellow-400"
                              }`}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-semibold text-white truncate">
                              {tc("data." + cred.course_id + ".title")}
                            </h3>
                            <p className="text-xs text-zinc-500 mt-0.5">C&oacute;digo: {cred.credential_code}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mb-4">
                          <Badge
                            className={`border-0 text-xs ${
                              cred.tipo === "final"
                                ? "bg-emerald-500/20 text-emerald-400"
                                : "bg-yellow-500/20 text-yellow-400"
                            }`}
                          >
                            {cred.tipo === "final" ? t("final") : t("provisional")}
                          </Badge>
                          <span className="text-xs text-zinc-500">
                            Emitido: {new Date(cred.issued_date).toLocaleDateString("es-ES", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          </span>
                        </div>

                        <div className="mt-auto">
                          <Button
                            variant="outline"
                            className="w-full border-white/10 text-zinc-300 hover:text-white hover:bg-white/10 rounded-lg"
                            onClick={() => alert("Descargando credencial...")}
                          >
                            <Download className="size-4 mr-1" />
                            {t("descargar")}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-center mt-12"
            >
              <Button asChild variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 rounded-xl">
                <Link href="/cursos">
                  <BookOpen className="size-4 mr-1" />
                  {t("obtenerNueva")}
                  <ArrowRight className="size-4 ml-1" />
                </Link>
              </Button>
            </motion.div>
          </>
        )}
      </div>
    </div>
  )
}
