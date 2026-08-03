import { useState } from "react"
import { type FormEvent } from "react"
import { CheckCircle2, Send } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { SERVICE_OPTIONS, SITE } from "@/lib/site"
import { cn } from "@/lib/utils"

type FormValues = {
  name: string
  email: string
  phone: string
  service: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (values.name.trim().length < 2) {
    errors.name = "Bitte geben Sie Ihren Namen an."
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Bitte geben Sie eine gültige E-Mail-Adresse an."
  }
  if (!values.service) {
    errors.service = "Bitte wählen Sie ein Anliegen."
  }
  if (values.message.trim().length < 10) {
    errors.message =
      "Bitte beschreiben Sie Ihr Anliegen mit mindestens 10 Zeichen."
  }

  return errors
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})

  function setValue(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      toast.error("Bitte prüfen Sie die markierten Felder.")
      return
    }

    const subject = `Angebotsanfrage via Website – ${values.name} (${values.service})`
    const body = [
      `Name: ${values.name}`,
      `E-Mail: ${values.email}`,
      values.phone ? `Telefon: ${values.phone}` : null,
      `Anliegen: ${values.service}`,
      "",
      "Nachricht:",
      values.message,
      "",
      "Gesendet über www.gashi-installationen.at",
    ]
      .filter(Boolean)
      .join("\n")

    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`

    toast.success("Ihr E-Mail-Programm wurde geöffnet – vielen Dank!", {
      description: "Die Nachricht ist bereits ausgefüllt, Sie müssen sie nur noch senden.",
    })
    setValues(INITIAL_VALUES)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Name *</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Ihr Name"
            value={values.name}
            onChange={(event) => setValue("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={cn(errors.name && "border-destructive")}
          />
          {errors.name ? (
            <p id="name-error" className="text-sm text-destructive">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="email">E-Mail *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="ihre@email.at"
            value={values.email}
            onChange={(event) => setValue("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={cn(errors.email && "border-destructive")}
          />
          {errors.email ? (
            <p id="email-error" className="text-sm text-destructive">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="phone">Telefon</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="0660 000 00 00"
            value={values.phone}
            onChange={(event) => setValue("phone", event.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="service">Anliegen *</Label>
          <Select
            value={values.service}
            onValueChange={(value) => setValue("service", value)}
          >
            <SelectTrigger
              id="service"
              className={cn(
                "w-full",
                errors.service && "border-destructive"
              )}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? "service-error" : undefined}
            >
              <SelectValue placeholder="Bitte wählen…" />
            </SelectTrigger>
            <SelectContent>
              {SERVICE_OPTIONS.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.service ? (
            <p id="service-error" className="text-sm text-destructive">
              {errors.service}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="message">Nachricht *</Label>
        <Textarea
          id="message"
          name="message"
          rows={6}
          placeholder="Beschreiben Sie kurz Ihr Anliegen – wir melden uns schnellstmöglich."
          value={values.message}
          onChange={(event) => setValue("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(errors.message && "border-destructive")}
        />
        {errors.message ? (
          <p id="message-error" className="text-sm text-destructive">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg">
          <Send aria-hidden="true" />
          Anfrage senden
        </Button>
        <p className="text-xs text-muted-foreground">
          <CheckCircle2
            aria-hidden="true"
            className="mr-1 inline size-3.5 text-secondary-600"
          />
          Ihre Daten werden ausschließlich zur Bearbeitung Ihrer Anfrage
          verwendet.
        </p>
      </div>
    </form>
  )
}
