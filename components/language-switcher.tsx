"use client"

import { useLocale, useTranslations } from "next-intl"
import { usePathname, useRouter } from "@/navigation"
import { Globe } from "lucide-react"
import { useState, useRef, useEffect } from "react"

const locales = ["es", "en", "pt"] as const

export function LanguageSwitcher() {
  const locale = useLocale()
  const t = useTranslations("language")
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [])

  const switchLocale = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale })
    setOpen(false)
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 text-white/70 hover:text-white transition-all duration-200 text-sm font-medium px-2 py-1 rounded-lg hover:bg-white/10"
      >
        <Globe size={14} />
        <span className="uppercase">{locale}</span>
      </button>
      {open && (
        <div className="absolute top-full right-0 mt-2 w-36 bg-black/90 backdrop-blur-xl border border-white/20 rounded-xl p-1.5 shadow-2xl z-50">
          {locales.map((l) => (
            <button
              key={l}
              onClick={() => switchLocale(l)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                locale === l
                  ? "text-white bg-white/10 font-medium"
                  : "text-white/60 hover:text-white hover:bg-white/10"
              }`}
            >
              <span className="uppercase mr-2">{l}</span>
              {t(l)}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
