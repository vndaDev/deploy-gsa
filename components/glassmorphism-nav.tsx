"use client"

import { useState, useEffect, useRef } from "react"
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTranslations } from "next-intl"
import { LanguageSwitcher } from "@/components/language-switcher"

export function GlassmorphicNav() {
  const t = useTranslations("nav")

  const navigation = [
    { name: t("inicio"), href: "/" },
    {
      name: t("cursos"),
      href: "/cursos",
      dropdown: [
        { name: t("info"), href: "/cursos?linea=info" },
        { name: t("gestion"), href: "/cursos?linea=gestion" },
        { name: t("mindfulness"), href: "/cursos?linea=mindfulness" },
      ],
    },
    {
      name: t("practitioners"),
      href: "/practitioners",
      dropdown: [
        { name: t("infoTrack"), href: "/practitioners/info" },
        { name: t("rrhhTrack"), href: "/practitioners/rrhh" },
        { name: t("holisticaTrack"), href: "/practitioners/holistica" },
      ],
    },
    { name: t("tienda"), href: "/tienda" },
    { name: t("nosotros"), href: "/about" },
    { name: t("contacto"), href: "/contacto" },
  ]
  const [isOpen, setIsOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [hasLoaded, setHasLoaded] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const lastScrollY = useRef(0)
  const pathname = usePathname()

  useEffect(() => {
    const timer = setTimeout(() => setHasLoaded(true), 100)

    const controlNavbar = () => {
      if (typeof window !== "undefined") {
        const currentScrollY = window.scrollY
        if (currentScrollY > 50) {
          if (currentScrollY > lastScrollY.current && currentScrollY - lastScrollY.current > 5) {
            setIsVisible(false)
          } else if (lastScrollY.current - currentScrollY > 5) {
            setIsVisible(true)
          }
        } else {
          setIsVisible(true)
        }
        lastScrollY.current = currentScrollY
      }
    }

    if (typeof window !== "undefined") {
      window.addEventListener("scroll", controlNavbar, { passive: true })
      return () => {
        window.removeEventListener("scroll", controlNavbar)
        clearTimeout(timer)
      }
    }

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    setIsOpen(false)
    setOpenDropdown(null)
  }, [pathname])

  return (
    <nav
      className={`fixed top-4 md:top-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
        isVisible ? "translate-y-0 opacity-100" : "-translate-y-20 md:-translate-y-24 opacity-0"
      } ${hasLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      style={{
        transition: hasLoaded ? "all 0.5s ease-out" : "opacity 0.8s ease-out, transform 0.8s ease-out",
      }}
      onMouseLeave={() => setOpenDropdown(null)}
    >
      <div className="w-[90vw] max-w-xs md:max-w-5xl mx-auto">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-3 md:px-6 md:py-2">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center hover:scale-105 transition-transform duration-200">
              <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-white/10 border border-white/20">
                <span className="text-sm md:text-base font-bold text-white">GSA</span>
              </div>
            </Link>

            <div className="hidden md:flex items-center space-x-6">
              {navigation.map((item) =>
                'dropdown' in item && item.dropdown ? (
                  <div
                    key={item.name}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.name)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <Link
                      href={item.href}
                      className={`text-white/80 hover:text-white hover:scale-105 transition-all duration-200 font-medium cursor-pointer flex items-center gap-1 ${
                        pathname.startsWith(item.href) ? 'text-white' : ''
                      }`}
                    >
                      {item.name}
                      <ChevronDown size={14} className={`transition-transform duration-200 ${openDropdown === item.name ? 'rotate-180' : ''}`} />
                    </Link>
                    <div
                      className={`absolute top-full left-0 mt-2 w-64 transition-all duration-200 ${
                        openDropdown === item.name ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                      }`}
                    >
                      <div className="bg-black/80 backdrop-blur-xl border border-white/20 rounded-xl p-2 shadow-2xl">
                        {item.dropdown.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.href}
                            className="block px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`text-white/80 hover:text-white hover:scale-105 transition-all duration-200 font-medium cursor-pointer ${
                      pathname === item.href ? 'text-white' : ''
                    }`}
                  >
                    {item.name}
                  </Link>
                ),
              )}
            </div>

            <div className="hidden md:flex items-center gap-2">
              <LanguageSwitcher />
              <Link
                href="/auth/login"
                className="text-white/70 hover:text-white transition-all duration-200 font-medium text-sm"
              >
                {t("ingresar")}
              </Link>
              <Link
                href="/auth/register"
                className="relative bg-white hover:bg-gray-50 text-black font-medium px-5 py-2 rounded-full flex items-center transition-all duration-300 hover:scale-105 hover:shadow-lg group text-sm"
              >
                <span className="mr-2">{t("inscribirme")}</span>
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white hover:scale-110 transition-transform duration-200 cursor-pointer"
            >
              <div className="relative w-6 h-6">
                <Menu
                  size={24}
                  className={`absolute inset-0 transition-all duration-300 ${
                    isOpen ? "opacity-0 rotate-180 scale-75" : "opacity-100 rotate-0 scale-100"
                  }`}
                />
                <X
                  size={24}
                  className={`absolute inset-0 transition-all duration-300 ${
                    isOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-180 scale-75"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="md:hidden relative">
        <div
          className={`fixed inset-0 bg-black/20 backdrop-blur-sm transition-all duration-300 ${
            isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setIsOpen(false)}
          style={{ zIndex: -1 }}
        />

        <div
          className={`mt-2 w-[90vw] max-w-xs mx-auto transition-all duration-500 ease-out transform-gpu ${
            isOpen ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-8 scale-95 pointer-events-none"
          }`}
        >
          <div className="bg-black/80 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-2xl">
            <div className="flex flex-col space-y-1">
              {navigation.map((item, index) => (
                <div key={item.name}>
                  {'dropdown' in item && item.dropdown ? (
                    <>
                      <Link
                        href={item.href}
                        className={`text-white/80 hover:text-white hover:bg-white/10 rounded-lg px-3 py-3 text-left transition-all duration-300 font-medium ${
                          isOpen ? "animate-mobile-menu-item" : ""
                        }`}
                        style={{ animationDelay: isOpen ? `${index * 80 + 100}ms` : "0ms" }}
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </Link>
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          className="text-white/60 hover:text-white hover:bg-white/10 rounded-lg px-6 py-2.5 text-sm block transition-all duration-300"
                          onClick={() => setIsOpen(false)}
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={`text-white/80 hover:text-white hover:bg-white/10 rounded-lg px-3 py-3 text-left transition-all duration-300 font-medium ${
                        isOpen ? "animate-mobile-menu-item" : ""
                      }`}
                      style={{ animationDelay: isOpen ? `${index * 80 + 100}ms` : "0ms" }}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              <div className="h-px bg-white/10 my-2" />
              <div className="flex justify-center py-2">
                <LanguageSwitcher />
              </div>
              <Link
                href="/auth/login"
                className={`text-white/70 hover:text-white hover:bg-white/10 rounded-lg px-3 py-3 text-left transition-all duration-300 ${
                  isOpen ? "animate-mobile-menu-item" : ""
                }`}
                style={{ animationDelay: isOpen ? `${navigation.length * 80 + 150}ms` : "0ms" }}
                onClick={() => setIsOpen(false)}
              >
                {t("ingresar")}
              </Link>
              <div className={isOpen ? "animate-mobile-menu-item" : ""}
                style={{ animationDelay: isOpen ? `${navigation.length * 80 + 200}ms` : "0ms" }}>
                <Link
                  href="/auth/register"
                  className="relative bg-white hover:bg-gray-50 text-black font-medium px-6 py-3 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105 hover:shadow-lg group mt-2"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="mr-2">{t("inscribirme")}</span>
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
