"use client"

import { motion } from "motion/react"
import { ShoppingCart, Archive, Users, BookHeart, Shirt, Sparkles, Star, BookOpen } from "lucide-react"
import Aurora from "@/components/Aurora"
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

export default function TiendaPage() {
  const t = useTranslations("tienda")
  const tp = useTranslations("tienda.productos")

  const PRODUCTS = [
    { icon: Archive, gradient: "from-blue-600/40 to-blue-900/40", color: "#3b82f6", key: "kit" },
    { icon: Users, gradient: "from-teal-600/40 to-teal-900/40", color: "#14b8a6", key: "guia" },
    { icon: BookHeart, gradient: "from-purple-600/40 to-purple-900/40", color: "#8b5cf6", key: "journal" },
    { icon: Shirt, gradient: "from-blue-600/40 to-purple-900/40", color: "#3b82f6", key: "camiseta" },
    { icon: Sparkles, gradient: "from-purple-600/40 to-teal-900/40", color: "#8b5cf6", key: "cartas" },
    { icon: Star, gradient: "from-teal-600/40 to-blue-900/40", color: "#14b8a6", key: "premium" },
  ]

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
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
              {t("title")}
            </h1>
            <p className="mt-4 text-lg text-zinc-400">
              {t("subtitle")}
            </p>
          </motion.div>
        </section>

        {/* Products Grid */}
        <section className="px-4 pb-24">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              {PRODUCTS.map((product) => {
                const Icon = product.icon
                return (
                  <motion.div key={product.key} variants={itemVariants}>
                    <GlassCard className="group h-full flex flex-col hover:border-white/20 transition-all duration-500">
                      <div
                        className={`relative w-full h-44 rounded-xl mb-5 bg-gradient-to-br ${product.gradient} flex items-center justify-center overflow-hidden`}
                      >
                        <div
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                          style={{
                            background: `radial-gradient(400px circle at 50% 50%, ${product.color}25, transparent 60%)`,
                          }}
                        />
                        <Icon className="size-16 text-white/60 group-hover:scale-110 transition-transform duration-500" />
                      </div>

                      <h3 className="text-lg font-semibold text-white mb-2">{tp(`${product.key}.title`)}</h3>
                      <p className="text-sm text-zinc-400 leading-relaxed flex-1 mb-4">{tp(`${product.key}.description`)}</p>

                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-white">
                          {tp(`${product.key}.price`)}
                        </span>
                        <Button
                          size="sm"
                          className="rounded-xl text-xs h-9"
                          style={{ background: product.color, color: "#fff" }}
                          onClick={() => alert(t("agregado"))}
                        >
                          <ShoppingCart className="size-3.5 mr-1" />
                          {t("agregar")}
                        </Button>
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
