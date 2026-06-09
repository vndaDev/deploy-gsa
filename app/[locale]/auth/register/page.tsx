"use client"

import { useState, useCallback } from "react"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { motion, AnimatePresence } from "motion/react"
import { User, Mail, Lock, Eye, EyeOff, Phone, ArrowRight, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import { cursos } from "@/lib/data"

type Step = 1 | 2 | 3

interface Step1Data {
  name: string
  email: string
  password: string
  confirmPassword: string
  phone: string
}

interface Step2Data {
  cursoId: string
}

interface Step3Data {
  cardNumber: string
  expiry: string
  cvc: string
  cardName: string
}

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -200 : 200, opacity: 0 }),
}

function formatCardNumber(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 16)
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ")
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4)
  if (digits.length > 2) return `${digits.slice(0, 2)}/${digits.slice(2)}`
  return digits
}

export default function RegisterPage() {
  const t = useTranslations("auth")
  const tc = useTranslations("cursos")
  const [step, setStep] = useState<Step>(1)
  const [direction, setDirection] = useState(1)

  const [step1, setStep1] = useState<Step1Data>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
  })
  const [step2, setStep2] = useState<Step2Data>({ cursoId: "" })
  const [step3, setStep3] = useState<Step3Data>({
    cardNumber: "",
    expiry: "",
    cvc: "",
    cardName: "",
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  function validateStep1(): boolean {
    const e: Record<string, string> = {}
    if (!step1.name.trim()) e.name = t("nombreObligatorio")
    if (!step1.email.trim()) e.email = t("emailObligatorio")
    if (!step1.password.trim()) e.password = t("passwordObligatoria")
    if (step1.password !== step1.confirmPassword) e.confirmPassword = t("passwordNoCoinciden")
    if (!step1.phone.trim()) e.phone = t("telefonoObligatorio")
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function validateStep3(): boolean {
    const e: Record<string, string> = {}
    if (!step3.cardName.trim()) e.cardName = t("nombreObligatorio")
    if (step3.cardNumber.replace(/\s/g, "").length < 16) e.cardNumber = t("numeroInvalido")
    if (step3.expiry.length < 5) e.expiry = t("fechaInvalida")
    if (step3.cvc.length < 3) e.cvc = t("cvcInvalido")
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const goNext = useCallback(() => {
    if (step === 1 && !validateStep1()) return
    if (step === 3) {
      if (!validateStep3()) return
      alert(t("completado"))
      return
    }
    setDirection(1)
    setStep((s) => (s + 1) as Step)
    setErrors({})
  }, [step, step1, step3])

  const goBack = useCallback(() => {
    setDirection(-1)
    setStep((s) => (s - 1) as Step)
    setErrors({})
  }, [])

  const activeColor = (s: Step) =>
    s === step
      ? "bg-white text-black"
      : s < step
        ? "bg-emerald-500 text-white"
        : "bg-white/10 text-zinc-500"

  const activeLine = (s: Step) =>
    s < step ? "bg-emerald-500" : "bg-white/10"

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-lg"
      >
        <Card
          className={cn(
            "border border-white/10 bg-white/5 backdrop-blur-xl",
            "shadow-[0_8px_32px_rgba(0,0,0,0.4)] rounded-2xl",
          )}
        >
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-2xl font-bold text-white">{t("registerTitle")}</CardTitle>
            <CardDescription className="text-zinc-400 mt-1">
              {t("registerSubtitle")}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-8">
            {/* Step Indicator */}
            <div className="flex items-center justify-center gap-0">
              {([1, 2, 3] as const).map((s, i) => (
                <div key={s} className="flex items-center">
                  <div
                    className={cn(
                      "w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300",
                      activeColor(s),
                    )}
                  >
                    {s < step ? (
                      <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    ) : (
                      s
                    )}
                  </div>
                  {i < 2 && (
                    <div
                      className={cn(
                        "w-16 sm:w-24 h-0.5 mx-2 transition-colors duration-300",
                        activeLine(s),
                      )}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Step Content */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={step}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                {step === 1 && (
                  <div className="space-y-4">
                    <p className="text-sm font-medium text-zinc-300 mb-4">{t("paso")} 1: {t("datosPersonales")}</p>

                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-zinc-300 text-sm">{t("nombre")}</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-zinc-500 pointer-events-none" />
                        <Input
                          id="name"
                          value={step1.name}
                          onChange={(e) => setStep1({ ...step1, name: e.target.value })}
                          className={cn("pl-10 bg-white/5 border-white/10 text-white placeholder:text-zinc-600", errors.name && "border-red-500")}
                        />
                      </div>
                      {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reg-email" className="text-zinc-300 text-sm">{t("email")}</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-zinc-500 pointer-events-none" />
                        <Input
                          id="reg-email"
                          type="email"
                          value={step1.email}
                          onChange={(e) => setStep1({ ...step1, email: e.target.value })}
                          className={cn("pl-10 bg-white/5 border-white/10 text-white placeholder:text-zinc-600", errors.email && "border-red-500")}
                        />
                      </div>
                      {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reg-password" className="text-zinc-300 text-sm">{t("password")}</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-zinc-500 pointer-events-none" />
                        <Input
                          id="reg-password"
                          type={showPassword ? "text" : "password"}
                          value={step1.password}
                          onChange={(e) => setStep1({ ...step1, password: e.target.value })}
                          className={cn("pl-10 pr-10 bg-white/5 border-white/10 text-white placeholder:text-zinc-600", errors.password && "border-red-500")}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                          tabIndex={-1}
                        >
                          {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                        </button>
                      </div>
                      {errors.password && <p className="text-xs text-red-400">{errors.password}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirm-password" className="text-zinc-300 text-sm">{t("confirmarPassword")}</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-zinc-500 pointer-events-none" />
                        <Input
                          id="confirm-password"
                          type={showConfirm ? "text" : "password"}
                          value={step1.confirmPassword}
                          onChange={(e) => setStep1({ ...step1, confirmPassword: e.target.value })}
                          className={cn("pl-10 pr-10 bg-white/5 border-white/10 text-white placeholder:text-zinc-600", errors.confirmPassword && "border-red-500")}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirm(!showConfirm)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                          tabIndex={-1}
                        >
                          {showConfirm ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                        </button>
                      </div>
                      {errors.confirmPassword && <p className="text-xs text-red-400">{errors.confirmPassword}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-zinc-300 text-sm">{t("telefono")}</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-zinc-500 pointer-events-none" />
                        <Input
                          id="phone"
                          type="tel"
                          value={step1.phone}
                          onChange={(e) => setStep1({ ...step1, phone: e.target.value })}
                          className={cn("pl-10 bg-white/5 border-white/10 text-white placeholder:text-zinc-600", errors.phone && "border-red-500")}
                        />
                      </div>
                      {errors.phone && <p className="text-xs text-red-400">{errors.phone}</p>}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <p className="text-sm font-medium text-zinc-300 mb-4">{t("paso")} 2: {t("seleccionCurso")}</p>

                    <div className="space-y-2">
                      <Label htmlFor="curso" className="text-zinc-300 text-sm">{t("seleccionarCurso")}</Label>
                      <Select
                        value={step2.cursoId}
                        onValueChange={(v) => setStep2({ cursoId: v })}
                      >
                        <SelectTrigger
                          id="curso"
                          className="w-full bg-white/5 border-white/10 text-white data-[placeholder]:text-zinc-600"
                        >
                          <SelectValue placeholder={t("seleccionarCurso")} />
                        </SelectTrigger>
                        <SelectContent>
                          {cursos.map((c) => (
                            <SelectItem key={c.id} value={c.id}>
                              {tc("data." + c.id + ".title")}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center gap-2 pt-2">
                      <div
                        className={cn(
                          "w-5 h-5 rounded-full border-2 flex items-center justify-center cursor-pointer transition-colors",
                          step2.cursoId === "explorar"
                            ? "border-white bg-white"
                            : "border-white/30",
                        )}
                        onClick={() => setStep2({ cursoId: "explorar" })}
                      >
                        {step2.cursoId === "explorar" && (
                          <div className="w-2 h-2 rounded-full bg-black" />
                        )}
                      </div>
                      <span className="text-sm text-zinc-400">{t("soloExplorar")}</span>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <p className="text-sm font-medium text-zinc-300 mb-4">{t("paso")} 3: {t("pago")}</p>

                    <div className="space-y-2">
                      <Label htmlFor="cardName" className="text-zinc-300 text-sm">{t("cardName")}</Label>
                      <Input
                        id="cardName"
                        value={step3.cardName}
                        onChange={(e) => setStep3({ ...step3, cardName: e.target.value })}
                        className={cn("bg-white/5 border-white/10 text-white placeholder:text-zinc-600", errors.cardName && "border-red-500")}
                      />
                      {errors.cardName && <p className="text-xs text-red-400">{errors.cardName}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cardNumber" className="text-zinc-300 text-sm">{t("cardNumber")}</Label>
                      <Input
                        id="cardNumber"
                        value={step3.cardNumber}
                        onChange={(e) => setStep3({ ...step3, cardNumber: formatCardNumber(e.target.value) })}
                        placeholder="4242 4242 4242 4242"
                        className={cn("bg-white/5 border-white/10 text-white placeholder:text-zinc-600 font-mono", errors.cardNumber && "border-red-500")}
                      />
                      {errors.cardNumber && <p className="text-xs text-red-400">{errors.cardNumber}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="expiry" className="text-zinc-300 text-sm">{t("cardExpiry")}</Label>
                        <Input
                          id="expiry"
                          value={step3.expiry}
                          onChange={(e) => setStep3({ ...step3, expiry: formatExpiry(e.target.value) })}
                          placeholder="MM/AA"
                          className={cn("bg-white/5 border-white/10 text-white placeholder:text-zinc-600 font-mono", errors.expiry && "border-red-500")}
                        />
                        {errors.expiry && <p className="text-xs text-red-400">{errors.expiry}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvc" className="text-zinc-300 text-sm">{t("cardCvc")}</Label>
                        <Input
                          id="cvc"
                          value={step3.cvc}
                          onChange={(e) => setStep3({ ...step3, cvc: e.target.value.replace(/\D/g, "").slice(0, 4) })}
                          placeholder="123"
                          className={cn("bg-white/5 border-white/10 text-white placeholder:text-zinc-600 font-mono", errors.cvc && "border-red-500")}
                        />
                        {errors.cvc && <p className="text-xs text-red-400">{errors.cvc}</p>}
                      </div>
                    </div>

                    <p className="text-xs text-zinc-500 pt-2">
                      {t("simulacionPago")}
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-2">
              {step > 1 ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={goBack}
                  className="border-white/10 text-zinc-300 hover:bg-white/10 rounded-xl"
                >
                  <ArrowLeft className="size-4 mr-1" />
                  {t("atras")}
                </Button>
              ) : (
                <div />
              )}

              <Button
                type="button"
                onClick={goNext}
                className={cn(
                  "bg-white text-black hover:bg-zinc-200 rounded-xl",
                  step === 3 ? "px-6" : "",
                )}
              >
                {step === 3 ? (
                  <>
                    {t("completar")}
                    <ArrowRight className="size-4 ml-1" />
                  </>
                ) : (
                  <>
                    {t("siguiente")}
                    <ArrowRight className="size-4 ml-1" />
                  </>
                )}
              </Button>
            </div>

            <p className="text-center text-sm text-zinc-500 pt-2">
              {t("yaTienesCuenta")}{" "}
              <Link href="/auth/login" className="text-white hover:underline font-medium">
                {t("iniciaSesion")}
              </Link>
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
