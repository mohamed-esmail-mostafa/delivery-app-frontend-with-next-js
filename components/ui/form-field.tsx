"use client"

import * as React from "react"
import { AlertCircle } from "lucide-react"

import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export interface FormFieldControlProps {
  id: string
  "aria-invalid": boolean
  "aria-describedby"?: string
}

interface FormFieldProps {
  id: string
  label: string
  hint?: string
  error?: string
  required?: boolean
  optionalLabel?: string
  className?: string
  children:
    | React.ReactNode
    | ((controlProps: FormFieldControlProps) => React.ReactNode)
}

export function FormField({
  id,
  label,
  hint,
  error,
  required = false,
  optionalLabel,
  className,
  children,
}: FormFieldProps) {
  const hintId = `${id}-hint`
  const errorId = `${id}-error`

  const describedBy =
    [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") ||
    undefined

  const controlProps: FormFieldControlProps = {
    id,
    "aria-invalid": Boolean(error),
    ...(describedBy ? { "aria-describedby": describedBy } : {}),
  }

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <Label htmlFor={id} className="text-sm font-medium text-foreground">
          <span>{label}</span>
          {required ? (
            <span aria-hidden="true" className="text-destructive">
              *
            </span>
          ) : optionalLabel ? (
            <span className="text-xs font-normal text-muted-foreground">
              ({optionalLabel})
            </span>
          ) : null}
        </Label>
      </div>

      {hint && (
        <p id={hintId} className="text-xs leading-relaxed text-muted-foreground">
          {hint}
        </p>
      )}

      {typeof children === "function" ? children(controlProps) : children}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-destructive"
        >
          <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}
