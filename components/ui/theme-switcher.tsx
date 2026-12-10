"use client"

import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { useTranslation } from "react-i18next"
import type { VariantProps } from "class-variance-authority"

import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const emptySubscribe = () => () => {}

function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
}

interface ThemeSwitcherProps {
  variant?: VariantProps<typeof buttonVariants>["variant"]
  size?: VariantProps<typeof buttonVariants>["size"]
  showLabel?: boolean
  className?: string
}

export default function ThemeSwitcher({
  variant = "default",
  size = "icon",
  showLabel = false,
  className,
}: ThemeSwitcherProps) {
  const { setTheme, resolvedTheme } = useTheme()
  const { t } = useTranslation("dashboard")
  const mounted = useIsMounted()

  const isDark = mounted && resolvedTheme === "dark"

  return (
    <Button
      type="button"
      variant={variant}
      size={showLabel ? "sm" : size}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={t("actions.toggleTheme")}
      className={cn(className)}
    >
      {isDark ? (
        <Sun className="size-4" aria-hidden="true" />
      ) : (
        <Moon className="size-4" aria-hidden="true" />
      )}
      {showLabel && (
        <span>{isDark ? t("actions.lightMode") : t("actions.darkMode")}</span>
      )}
    </Button>
  )
}
