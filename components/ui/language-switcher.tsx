"use client"

import { Languages } from "lucide-react"
import { useTranslation } from "react-i18next"
import type { VariantProps } from "class-variance-authority"

import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface LanguageSwitcherProps {
  variant?: VariantProps<typeof buttonVariants>["variant"]
  size?: VariantProps<typeof buttonVariants>["size"]
  compact?: boolean
  showIcon?: boolean
  className?: string
}

export default function LanguageSwitcher({
  variant = "default",
  size = "default",
  compact = false,
  showIcon = false,
  className,
}: LanguageSwitcherProps) {
  const { i18n } = useTranslation()

  const currentLanguage = i18n.resolvedLanguage || i18n.language || "ar"
  const isArabic = currentLanguage.startsWith("ar")

  const changeLanguage = (language: "ar" | "en") => {
    void i18n.changeLanguage(language)
  }

  const label = compact
    ? isArabic
      ? "EN"
      : "عربي"
    : isArabic
      ? "English"
      : "العربية"

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={() => changeLanguage(isArabic ? "en" : "ar")}
      className={cn(className)}
      aria-label={isArabic ? "Switch to English" : "التغيير إلى العربية"}
    >
      {showIcon && <Languages className="size-4" aria-hidden="true" />}
      <span>{label}</span>
    </Button>
  )
}
