"use client"

import { useState, type FormEvent } from "react"
import { motion } from "motion/react"
import { Mail, Phone, MapPin, Globe, Send, MessageSquare } from "lucide-react"
import Aurora from "@/components/Aurora"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useTranslations } from "next-intl"

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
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

export default function ContactoPage() {
  const t = useTranslations("contacto")

  const SUBJECTS = [t("info"), t("soporte"), t("colaboracion"), t("otro")]
  const [formData, setFormData] = useState({ name: "", email: "", subject: SUBJECTS[0], message: "" })

  const CONTACT_INFO = [
    {
      icon: Mail,
      label: t("emailLabel"),
      value: "contacto@globalsynergyacademy.com",
      href: "mailto:contacto@globalsynergyacademy.com",
      color: "#3b82f6",
    },
    {
      icon: Phone,
      label: t("telefono"),
      value: "+58 412 123 4567",
      href: "tel:+584121234567",
      color: "#14b8a6",
    },
    {
      icon: MapPin,
      label: t("ubicacion"),
      value: t("ubicacionDesc"),
      color: "#8b5cf6",
    },
    {
      icon: Globe,
      label: t("social"),
      value: "@globalsynergyacademy",
      href: "https://instagram.com/globalsynergyacademy",
      color: "#3b82f6",
    },
  ]

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    alert(t("enviado"))
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 w-full h-full z-0">
        <Aurora colorStops={["#3b82f6", "#14b8a6", "#8b5cf6"]} amplitude={1.2} blend={0.6} speed={0.8} />
      </div>

      <main className="relative z-10">
        {/* Hero */}
        <section className="relative pt-32 pb-12 px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">{t("title")}</h1>
            <p className="mt-4 text-lg text-zinc-400">
              {t("subtitle")}
            </p>
          </motion.div>
        </section>

        {/* Content */}
        <section className="px-4 pb-24">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Form */}
            <motion.div
              className="lg:col-span-3"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <GlassCard>
                <motion.div variants={itemVariants}>
                  <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-2">
                    <MessageSquare className="size-5 text-blue-400" />
                    {t("mensaje")}
                  </h2>
                </motion.div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <motion.div variants={itemVariants}>
                    <label className="block text-sm text-zinc-400 mb-1.5">{t("nombre")}</label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t("nombre")}
                      className="bg-white/5 border-white/10 text-white placeholder:text-zinc-600"
                      required
                    />
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <label className="block text-sm text-zinc-400 mb-1.5">{t("email")}</label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={t("email")}
                      className="bg-white/5 border-white/10 text-white placeholder:text-zinc-600"
                      required
                    />
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <label className="block text-sm text-zinc-400 mb-1.5">{t("asunto")}</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="flex h-9 w-full min-w-0 rounded-md border border-white/10 bg-white/5 px-3 py-1 text-base text-white shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] md:text-sm"
                    >
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s} className="bg-black text-white">
                          {s}
                        </option>
                      ))}
                    </select>
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <label className="block text-sm text-zinc-400 mb-1.5">{t("mensaje")}</label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={t("mensaje")}
                      className="bg-white/5 border-white/10 text-white placeholder:text-zinc-600 min-h-[140px]"
                      required
                    />
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <Button
                      type="submit"
                      className="w-full h-11 text-base bg-white text-black hover:bg-zinc-200 rounded-xl"
                    >
                      <Send className="size-4 mr-1" />
                      {t("enviar")}
                    </Button>
                  </motion.div>
                </form>
              </GlassCard>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              className="lg:col-span-2 space-y-6"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {CONTACT_INFO.map((info, i) => {
                const Icon = info.icon
                return (
                  <motion.div key={info.label} variants={itemVariants}>
                    <GlassCard className="group hover:border-white/20 transition-all duration-500">
                      <div className="flex items-start gap-4">
                        <div
                          className="inline-flex items-center justify-center w-12 h-12 rounded-xl shrink-0 border border-white/10"
                          style={{ background: `${info.color}15` }}
                        >
                          <Icon className="size-5" style={{ color: info.color }} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm text-zinc-500 mb-0.5">{info.label}</p>
                          {info.href ? (
                            <a
                              href={info.href}
                              className="text-white hover:text-blue-300 transition-colors text-sm font-medium break-all"
                            >
                              {info.value}
                            </a>
                          ) : (
                            <p className="text-white text-sm font-medium">{info.value}</p>
                          )}
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  )
}
