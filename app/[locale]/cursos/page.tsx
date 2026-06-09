"use client"

import { useState, useMemo, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { motion } from "motion/react"
import { Search, Clock, User, ChevronRight, AlertCircle, BookOpen, Users, Sparkles, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cursos } from "@/lib/data"
import { COLORES_LINEA, NOMBRES_LINEA, type LineaInvestigacion } from "@/lib/types"
import { cn } from "@/lib/utils"
import { useTranslations } from "next-intl"

type TabValue = "todos" | LineaInvestigacion

const TABS: { value: TabValue; icon: typeof BookOpen }[] = [
  { value: "todos", icon: BookOpen },
  { value: "info", icon: BookOpen },
  { value: "gestion", icon: Users },
  { value: "mindfulness", icon: Sparkles },
]

const ICON_MAP = { info: BookOpen, gestion: Users, mindfulness: Sparkles } as const

function EmptyState({ activeTab, search, typeFilter, t }: { activeTab: TabValue; search: string; typeFilter: string; t: (key: string) => string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="col-span-full flex flex-col items-center justify-center py-20 text-center"
    >
      <AlertCircle className="size-12 text-zinc-600 mb-4" />
      <h3 className="text-xl font-semibold text-zinc-300 mb-2">{t("sinResultados")}</h3>
      <p className="text-sm text-zinc-500 max-w-md">
        {search
          ? `No hay cursos que coincidan con "${search}"`
          : activeTab !== "todos"
            ? `No hay cursos en la línea "${NOMBRES_LINEA[activeTab as LineaInvestigacion]}" con los filtros seleccionados`
            : "No hay cursos disponibles con los filtros seleccionados"}
      </p>
    </motion.div>
  )
}

export default function CursosPage() {
  const t = useTranslations("cursos")
  const searchParams = useSearchParams()
  const [activeTab, setActiveTab] = useState<TabValue>("todos")
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState<string>("todos")

  useEffect(() => {
    const linea = searchParams.get("linea")
    if (linea === "info" || linea === "gestion" || linea === "mindfulness") {
      setActiveTab(linea)
    }
  }, [searchParams])

  const filtered = useMemo(() => {
    return cursos.filter((curso) => {
      if (activeTab !== "todos" && curso.linea !== activeTab) return false
      if (typeFilter !== "todos" && curso.type !== typeFilter) return false
      if (search && !curso.title.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [activeTab, typeFilter, search])

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            {t("title")}
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-10"
        >
          {/* Linea tabs */}
          <div className="flex flex-wrap gap-2">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.value
              const Icon = tab.icon
              const color = tab.value !== "todos" ? COLORES_LINEA[tab.value as LineaInvestigacion] : null
              return (
                <button
                  key={tab.value}
                  onClick={() => setActiveTab(tab.value)}
                  className={cn(
                    "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-white/10 text-white border border-white/20 shadow-sm"
                      : "text-zinc-400 hover:text-zinc-200 hover:bg-white/5 border border-transparent",
                  )}
                  style={
                    isActive && color
                      ? { borderColor: `${color.primary}40`, background: `${color.primary}15` }
                      : undefined
                  }
                >
                  <Icon className="size-4" />
                  {tab.value === "todos" ? t("filtroTodos") : NOMBRES_LINEA[tab.value as LineaInvestigacion]}
                </button>
              )
            })}
          </div>

          {/* Search + Type filter */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:flex-none sm:w-60">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-zinc-500" />
              <Input
                placeholder={t("buscar")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 h-9 bg-white/5 border-white/10 text-sm text-white placeholder:text-zinc-500 focus-visible:ring-white/20"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="h-9 w-full sm:w-36 bg-white/5 border-white/10 text-sm text-white">
                <SelectValue placeholder={t("tipoFiltro")} />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-white/10 text-white">
                <SelectItem value="todos">{t("filtroTodos")}</SelectItem>
                <SelectItem value="permanente">{t("permanente")}</SelectItem>
                <SelectItem value="avanzada">{t("avanzada")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Course grid */}
        <motion.div
          key={`${activeTab}-${typeFilter}-${search}`}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06 } },
          }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.length === 0 ? (
            <EmptyState activeTab={activeTab} search={search} typeFilter={typeFilter} t={t} />
          ) : (
            filtered.map((curso) => {
              const color = COLORES_LINEA[curso.linea]
              const nombreLinea = NOMBRES_LINEA[curso.linea]
              const pct = Math.round((curso.cupo.disponibles / curso.cupo.total) * 100)
              const isLow = curso.cupo.disponibles < 5

              return (
                <motion.div
                  key={curso.id}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                  }}
                >
                  <Link href={`/cursos/${curso.id}`} className="block h-full group">
                    <Card
                      className={cn(
                        "relative h-full border-white/10 bg-white/[0.04] backdrop-blur-xl overflow-hidden",
                        "transition-all duration-500 hover:border-white/20 hover:bg-white/[0.08]",
                      )}
                    >
                      <div
                        className="absolute top-0 left-0 right-0 h-[2px] rounded-full opacity-60 group-hover:opacity-100 transition-opacity"
                        style={{ background: `linear-gradient(90deg, transparent, ${color.primary}, transparent)` }}
                      />
                      <CardContent className="p-6 flex flex-col h-full">
                        {/* Linea badge */}
                        <Badge
                          className="self-start mb-3 border-0 text-xs font-medium"
                          style={{ background: `${color.primary}20`, color: color.primary }}
                        >
                          {nombreLinea}
                        </Badge>

                        {/* Title */}
                        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-200 transition-colors">
                          {t(`data.${curso.id}.title`)}
                        </h3>

                        {/* Description */}
                        <p className="text-sm text-zinc-400 mb-4 line-clamp-2 leading-relaxed">
                          {t(`data.${curso.id}.description`)}
                        </p>

                        {/* Instructor & meta */}
                        <div className="flex items-center gap-3 text-xs text-zinc-500 mb-4">
                          <span className="flex items-center gap-1">
                            <User className="size-3.5" />
                            {curso.instructor}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="size-3.5" />
                            {curso.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <BarChart3 className="size-3.5" />
                            {curso.hours}{t("horas")}
                          </span>
                        </div>

                        {/* Price */}
                        <div className="text-sm font-semibold text-white mb-3">
                          ${curso.price}
                          <span className="text-zinc-500 font-normal text-xs ml-1">USD</span>
                        </div>

                        {/* Cupo bar */}
                        <div className="mt-auto space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className={cn("text-zinc-500", isLow && "text-red-400 font-medium")}>
                              {curso.cupo.disponibles} {t("cupos")} {t("disponibles")}
                            </span>
                            <span className="text-zinc-600">
                              {curso.cupo.total} total
                            </span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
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
                        <div className="mt-4 pt-4 border-t border-white/5">
                          <Button
                            size="sm"
                            className="w-full text-xs h-9 rounded-lg"
                            style={{ background: color.primary, color: "#fff" }}
                          >
                            {t("verCurso")}
                            <ChevronRight className="size-3.5 ml-1" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              )
            })
          )}
        </motion.div>

        {/* Results count */}
        {filtered.length > 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center text-xs text-zinc-600 mt-8"
          >
            Mostrando {filtered.length} de {cursos.length} cursos
          </motion.p>
        )}
      </div>
    </div>
  )
}
