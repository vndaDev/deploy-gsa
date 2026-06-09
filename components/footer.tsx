"use client"
import type React from "react"
import type { ComponentProps, ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from "lucide-react"
import Link from "next/link"
import { useTranslations } from "next-intl"

export function Footer() {
  const t = useTranslations("footer")

  const footerLinks = [
    {
      label: t("cursos"),
      links: [
        { title: "Información y Conocimiento", href: "/cursos?linea=info" },
        { title: "Gestión de Personas", href: "/cursos?linea=gestion" },
        { title: "Mindfulness y Holística", href: "/cursos?linea=mindfulness" },
        { title: t("todosLosCursos"), href: "/cursos" },
      ],
    },
    {
      label: t("gsa"),
      links: [
        { title: t("nosotros"), href: "/about" },
        { title: t("contacto"), href: "/contacto" },
        { title: t("tienda"), href: "/tienda" },
        { title: t("practitioners"), href: "/practitioners" },
      ],
    },
    {
      label: t("miCuenta"),
      links: [
        { title: t("iniciarSesion"), href: "/auth/login" },
        { title: t("registrarse"), href: "/auth/register" },
        { title: t("miEspacio"), href: "/my-space" },
        { title: t("credenciales"), href: "/my-space/credenciales" },
      ],
    },
    {
      label: t("redes"),
      links: [
        { title: "Facebook", href: "#", icon: FacebookIcon },
        { title: "Instagram", href: "#", icon: InstagramIcon },
        { title: "YouTube", href: "#", icon: YoutubeIcon },
        { title: "LinkedIn", href: "#", icon: LinkedinIcon },
      ],
    },
  ]
  return (
    <footer className="md:rounded-t-6xl relative w-full max-w-6xl mx-auto flex flex-col items-center justify-center rounded-t-4xl border-t bg-[radial-gradient(35%_128px_at_50%_0%,theme(backgroundColor.white/8%),transparent)] px-6 py-12 lg:py-16">
      <div className="bg-foreground/20 absolute top-0 right-1/2 left-1/2 h-px w-1/3 -translate-x-1/2 -translate-y-1/2 rounded-full blur" />

      <div className="grid w-full gap-8 xl:grid-cols-3 xl:gap-8">
        <AnimatedContainer className="space-y-4">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-white/10 border border-white/20">
              <span className="text-lg font-bold text-white">GSA</span>
            </div>
            <div>
              <p className="text-white font-semibold text-sm">Global Synergy Academy</p>
              <p className="text-white/50 text-xs">{t("tagline")}</p>
            </div>
          </Link>
          <div className="text-muted-foreground mt-8 text-sm md:mt-0 md:block hidden">
            <p>© {new Date().getFullYear()} {t("copyright")}</p>
          </div>
        </AnimatedContainer>

        <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4 xl:col-span-2 xl:mt-0">
          {footerLinks.map((section, index) => (
            <AnimatedContainer key={section.label} delay={0.1 + index * 0.1}>
              <div className="mb-10 md:mb-0">
                <h3 className="text-xs text-white/60 uppercase tracking-wider">{section.label}</h3>
                <ul className="text-muted-foreground mt-4 space-y-2 text-sm">
                  {section.links.map((link) => (
                    <li key={link.title}>
                      <Link
                        href={link.href}
                        className="hover:text-foreground inline-flex items-center transition-all duration-300 text-white/50 hover:text-white"
                      >
                        {link.icon && <link.icon className="me-1 size-4" />}
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedContainer>
          ))}
        </div>
      </div>

      <div className="md:hidden mt-8 text-center space-y-2">
        <p className="text-muted-foreground text-sm">© {new Date().getFullYear()} {t("copyright")}</p>
      </div>

      <div className="hidden md:block mt-8 pt-6 border-t border-foreground/10 w-full">
        <p className="text-muted-foreground text-xs text-center">{t("hecho")}</p>
      </div>
    </footer>
  )
}

type ViewAnimationProps = {
  delay?: number
  className?: ComponentProps<typeof motion.div>["className"]
  children: ReactNode
}

function AnimatedContainer({ className, delay = 0.1, children }: ViewAnimationProps) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ filter: "blur(4px)", translateY: -8, opacity: 0 }}
      whileInView={{ filter: "blur(0px)", translateY: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
