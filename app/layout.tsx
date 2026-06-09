import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Global Synergy Academy — Conocimiento sin fronteras",
  description:
    "Plataforma de formación en archivología, gestión de personas y mindfulness holística. Cursos con certificación, LMS interactivo y triple línea de investigación.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children
}
