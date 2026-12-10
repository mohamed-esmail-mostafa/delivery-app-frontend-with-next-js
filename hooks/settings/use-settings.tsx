"use client"

import { useCallback, useMemo, useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useFormik } from "formik"
import * as Yup from "yup"

import { toast } from "@/components/ui/toast"
import useImports from "@/hooks/use-imports"
import { api } from "@/lib/axios"
import type {
  Setting,
  SettingFormValues,
  UpdateSettingPayload,
} from "@/types/settings"

const SETTINGS_QUERY_KEY = ["settings"] as const

const DEFAULT_FORM_VALUES: SettingFormValues = {
  name_ar: "",
  name_en: "",
  description: "",
  logo: "",
  logo_id: "",
  favicon: "",
  favicon_id: "",
  email: "",
  phone: "",
  address: "",
  whatsapp: "",
  maintenance_mode: false,
  maintenance_message: "",
  order_extra_ratio: "",
}

function mapSettingToFormValues(setting?: Setting | null): SettingFormValues {
  if (!setting) return DEFAULT_FORM_VALUES

  return {
    name_ar: setting.name_ar ?? "",
    name_en: setting.name_en ?? "",
    description: setting.description ?? "",
    logo: setting.logo ?? "",
    logo_id: setting.logo_id ?? "",
    favicon: setting.favicon ?? "",
    favicon_id: setting.favicon_id ?? "",
    email: setting.email ?? "",
    phone: setting.phone ?? "",
    address: setting.address ?? "",
    whatsapp: setting.whatsapp ?? "",
    maintenance_mode: Boolean(setting.maintenance_mode),
    maintenance_message: setting.maintenance_message ?? "",
    order_extra_ratio: setting.order_extra_ratio ?? "",
  }
}

function normalizeOptional(value: string): string | null {
  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : null
}

function buildUpdatePayload(values: SettingFormValues): UpdateSettingPayload {
  return {
    name_ar: values.name_ar.trim(),
    name_en: normalizeOptional(values.name_en),
    description: normalizeOptional(values.description),
    logo: normalizeOptional(values.logo),
    logo_id: normalizeOptional(values.logo_id),
    favicon: normalizeOptional(values.favicon),
    favicon_id: normalizeOptional(values.favicon_id),
    email: normalizeOptional(values.email),
    phone: normalizeOptional(values.phone),
    address: normalizeOptional(values.address),
    whatsapp: normalizeOptional(values.whatsapp),
    maintenance_mode: Boolean(values.maintenance_mode),
    maintenance_message: normalizeOptional(values.maintenance_message),
    order_extra_ratio: normalizeOptional(values.order_extra_ratio),
  }
}

export default function useSettings() {
  const queryClient = useQueryClient()
  const { tSettings, tValidations } = useImports()
  const [uploadingFields, setUploadingFields] = useState<Record<string, boolean>>({})

  const {
    data: settings,
    isLoading,
    isError,
    refetch,
  } = useQuery<Setting | null>({
    queryKey: SETTINGS_QUERY_KEY,
    queryFn: async () => {
      const response = await api.get("/settings")
      const payload = response.data
      if (payload && typeof payload === "object" && "data" in payload) {
        return (payload.data as Setting | null) ?? null
      }
      return (payload as Setting | null) ?? null
    },
  })

  const mutation = useMutation({
    mutationFn: async (payload: UpdateSettingPayload) => {
      const response = await api.put("/settings", payload)
      const data = response.data
      if (data && typeof data === "object" && "data" in data) {
        return data.data as Setting
      }
      return data as Setting
    },
    onSuccess: (updatedSetting) => {
      queryClient.setQueryData(SETTINGS_QUERY_KEY, updatedSetting)
      toast.add({
        type: "success",
        title: tSettings("feedback.saveSuccessTitle"),
        description: tSettings("feedback.saveSuccessDescription"),
      })
    },
    onError: (error: unknown) => {
      const message =
        (error as { response?: { data?: { message?: string | string[] } } })
          ?.response?.data?.message
      const resolvedMessage = Array.isArray(message)
        ? message[0]
        : message || tSettings("feedback.saveErrorDescription")

      toast.add({
        type: "error",
        title: tSettings("feedback.saveErrorTitle"),
        description: resolvedMessage,
      })
    },
  })

  const validationSchema = useMemo(
    () =>
      Yup.object({
        name_ar: Yup.string()
          .trim()
          .required(tValidations("required"))
          .min(2, tValidations("min", { count: 2 })),
        name_en: Yup.string()
          .trim()
          .test(
            "min-if-present",
            tValidations("min", { count: 2 }),
            (val) => !val || val.length >= 2
          ),
        description: Yup.string().nullable(),
        logo: Yup.string().nullable(),
        logo_id: Yup.string().nullable(),
        favicon: Yup.string().nullable(),
        favicon_id: Yup.string().nullable(),
        email: Yup.string()
          .trim()
          .test(
            "valid-email-if-present",
            tValidations("not-valid-email"),
            (val) => !val || Yup.string().email().isValidSync(val)
          ),
        phone: Yup.string().nullable(),
        address: Yup.string().nullable(),
        whatsapp: Yup.string().nullable(),
        maintenance_mode: Yup.boolean(),
        maintenance_message: Yup.string().nullable(),
        order_extra_ratio: Yup.string()
          .trim()
          .test(
            "numeric-if-present",
            tValidations("invalid-number"),
            (val) => !val || !Number.isNaN(Number(val))
          )
          .test(
            "range-if-present",
            tValidations("ratio-range"),
            (val) => !val || (Number(val) >= 0 && Number(val) <= 100)
          ),
      }),
    [tValidations]
  )

  const initialValues = useMemo(
    () => mapSettingToFormValues(settings),
    [settings]
  )

  const formik = useFormik<SettingFormValues>({
    initialValues,
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values) => {
      if (Object.values(uploadingFields).some(Boolean)) {
        toast.add({
          type: "warning",
          title: tSettings("preview.uploadInProgress"),
        })
        return
      }
      await mutation.mutateAsync(buildUpdatePayload(values))
    },
  })

  const setFieldUploading = useCallback((field: string, uploading: boolean) => {
    setUploadingFields((prev) => ({ ...prev, [field]: uploading }))
  }, [])

  const isUploadingMedia = useMemo(
    () => Object.values(uploadingFields).some(Boolean),
    [uploadingFields]
  )

  const getFieldError = useCallback(
    (field: keyof SettingFormValues): string | undefined => {
      const show = Boolean(formik.touched[field]) || formik.submitCount > 0
      if (!show) return undefined
      const err = formik.errors[field]
      return typeof err === "string" ? err : undefined
    },
    [formik.errors, formik.submitCount, formik.touched]
  )

  const handleDiscard = useCallback(() => {
    formik.resetForm({ values: initialValues })
  }, [formik, initialValues])

  const handleFormSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      const errors = await formik.validateForm()
      const errorKeys = Object.keys(errors) as Array<keyof SettingFormValues>

      if (errorKeys.length > 0) {
        const touchedMap = errorKeys.reduce<Record<string, boolean>>(
          (acc, key) => {
            acc[key] = true
            return acc
          },
          {}
        )
        await formik.setTouched(touchedMap, false)

        toast.add({
          type: "error",
          title: tSettings("feedback.validationErrorTitle"),
          description: tSettings("feedback.validationErrorDescription"),
        })

        const firstFieldId = `setting-${errorKeys[0]}`
        const el = document.getElementById(firstFieldId)
        el?.focus()
        el?.scrollIntoView({ behavior: "smooth", block: "center" })
        return
      }

      formik.handleSubmit(e)
    },
    [formik, tSettings]
  )

  return {
    settings,
    isLoading,
    isError,
    refetch,
    formik,
    isSaving: mutation.isPending || formik.isSubmitting,
    isUploadingMedia,
    setFieldUploading,
    getFieldError,
    handleDiscard,
    handleFormSubmit,
  }
}
