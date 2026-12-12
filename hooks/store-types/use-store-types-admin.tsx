"use client"

import { useCallback, useMemo, useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useFormik } from "formik"
import * as Yup from "yup"

import { toast } from "@/components/ui/toast"
import useImports from "@/hooks/use-imports"
import { api } from "@/lib/axios"
import type {
  CreateStoreTypePayload,
  StoreType,
  StoreTypeFormValues,
  UpdateStoreTypePayload,
} from "@/types/store-type"

const STORE_TYPES_QUERY_ROOT = ["store-types"] as const

const EMPTY_FORM_VALUES: StoreTypeFormValues = {
  name_en: "",
  name_ar: "",
  description: "",
  image: "",
  image_id: "",
}

function mapStoreTypeToFormValues(item?: StoreType | null): StoreTypeFormValues {
  if (!item) return EMPTY_FORM_VALUES

  return {
    name_en: item.name_en ?? "",
    name_ar: item.name_ar ?? "",
    description: item.description ?? "",
    image: item.image ?? "",
    image_id: item.image_id ?? "",
  }
}

function extractApiErrorMessage(error: unknown, fallback: string): string {
  const message = (
    error as { response?: { data?: { message?: string | string[] } } }
  )?.response?.data?.message

  if (Array.isArray(message) && message.length > 0) {
    return message[0]
  }
  if (typeof message === "string" && message.trim().length > 0) {
    return message
  }
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message
  }
  return fallback
}

function buildCreatePayload(values: StoreTypeFormValues): CreateStoreTypePayload {
  const description = values.description.trim()
  const image = values.image.trim()
  const imageId = values.image_id.trim()

  return {
    name_en: values.name_en.trim(),
    name_ar: values.name_ar.trim(),
    ...(description ? { description } : {}),
    ...(image ? { image } : {}),
    ...(imageId ? { image_id: imageId } : {}),
  }
}

function buildUpdatePayload(values: StoreTypeFormValues): UpdateStoreTypePayload {
  const image = values.image.trim()
  const imageId = values.image_id.trim()

  return {
    name_en: values.name_en.trim(),
    name_ar: values.name_ar.trim(),
    description: values.description.trim(),
    image: image || null,
    image_id: imageId || null,
  }
}

export type PlaceFilterValue = "all" | number

export default function useStoreTypesAdmin() {
  const queryClient = useQueryClient()
  const { tStoreTypes, tValidations, isArabic } = useImports()
  const [searchQuery, setSearchQuery] = useState("")
  const [placeFilter, setPlaceFilter] = useState<PlaceFilterValue>("all")
  const [formOpen, setFormOpen] = useState(false)
  const [editingStoreType, setEditingStoreType] = useState<StoreType | null>(null)
  const [deletingStoreType, setDeletingStoreType] = useState<StoreType | null>(null)
  const [isUploadingImage, setIsUploadingImage] = useState(false)

  const getDisplayName = useCallback(
    (item: Pick<StoreType, "name_ar" | "name_en">) =>
      isArabic ? item.name_ar || item.name_en : item.name_en || item.name_ar,
    [isArabic]
  )

  const {
    data: storeTypes = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery<StoreType[]>({
    queryKey: [...STORE_TYPES_QUERY_ROOT, "admin", placeFilter],
    queryFn: async () => {
      const endpoint =
        placeFilter === "all"
          ? "/store-types"
          : `/store-types/place/${placeFilter}`
      const response = await api.get(endpoint)
      const payload = response.data
      if (payload && typeof payload === "object" && "data" in payload) {
        return Array.isArray(payload.data) ? (payload.data as StoreType[]) : []
      }
      return Array.isArray(payload) ? (payload as StoreType[]) : []
    },
  })

  const createMutation = useMutation({
    mutationFn: async (payload: CreateStoreTypePayload) => {
      const response = await api.post("/store-types/create", payload)
      return (response.data?.data ?? response.data) as StoreType
    },
    onSuccess: async (created) => {
      await queryClient.invalidateQueries({ queryKey: STORE_TYPES_QUERY_ROOT })
      toast.add({
        type: "success",
        title: tStoreTypes("feedback.createSuccessTitle"),
        description: tStoreTypes("feedback.createSuccessDescription", {
          name: getDisplayName(created),
        }),
      })
      setFormOpen(false)
      setEditingStoreType(null)
    },
    onError: (error) => {
      console.log("error Adding store type" , error)
      toast.add({
        type: "error",
        title: tStoreTypes("feedback.actionErrorTitle"),
        description: extractApiErrorMessage(
          error,
          tStoreTypes("feedback.actionErrorDescription")
        ),
      })
    },
  })

  const updateMutation = useMutation({
    mutationFn: async ({
      id,
      payload,
    }: {
      id: number
      payload: UpdateStoreTypePayload
    }) => {
      const response = await api.put(`/store-types/${id}`, payload)
      return (response.data?.data ?? response.data) as StoreType
    },
    onSuccess: async (updated) => {
      await queryClient.invalidateQueries({ queryKey: STORE_TYPES_QUERY_ROOT })
      toast.add({
        type: "success",
        title: tStoreTypes("feedback.updateSuccessTitle"),
        description: tStoreTypes("feedback.updateSuccessDescription", {
          name: getDisplayName(updated),
        }),
      })
      setFormOpen(false)
      setEditingStoreType(null)
    },
    onError: (error) => {
      toast.add({
        type: "error",
        title: tStoreTypes("feedback.actionErrorTitle"),
        description: extractApiErrorMessage(
          error,
          tStoreTypes("feedback.actionErrorDescription")
        ),
      })
    },
  })

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/store-types/${id}`)
      return id
    },
    onSuccess: async () => {
      const deletedName = deletingStoreType
        ? getDisplayName(deletingStoreType)
        : ""
      await queryClient.invalidateQueries({ queryKey: STORE_TYPES_QUERY_ROOT })
      toast.add({
        type: "success",
        title: tStoreTypes("feedback.deleteSuccessTitle"),
        description: tStoreTypes("feedback.deleteSuccessDescription", {
          name: deletedName,
        }),
      })
      setDeletingStoreType(null)
    },
    onError: (error) => {
      toast.add({
        type: "error",
        title: tStoreTypes("feedback.actionErrorTitle"),
        description: extractApiErrorMessage(
          error,
          tStoreTypes("feedback.actionErrorDescription")
        ),
      })
    },
  })

  const validationSchema = useMemo(
    () =>
      Yup.object({
        name_ar: Yup.string()
          .trim()
          .required(tValidations("required"))
          .min(2, tValidations("min", { count: 2 }))
          .max(255, tValidations("max", { count: 255 })),
        name_en: Yup.string()
          .trim()
          .required(tValidations("required"))
          .min(2, tValidations("min", { count: 2 }))
          .max(255, tValidations("max", { count: 255 })),
        description: Yup.string()
          .trim()
          .max(1000, tValidations("max", { count: 1000 })),
        image: Yup.string()
          .trim()
          .test(
            "valid-url-if-present",
            tValidations("required"),
            (val) => !val || Yup.string().url().isValidSync(val)
          ),
        image_id: Yup.string().nullable(),
      }),
    [tValidations]
  )

  const initialValues = useMemo(
    () => mapStoreTypeToFormValues(editingStoreType),
    [editingStoreType]
  )

  const formik = useFormik<StoreTypeFormValues>({
    initialValues,
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values) => {
      if (isUploadingImage) {
        toast.add({
          type: "warning",
          title: tStoreTypes("feedback.uploadInProgress"),
        })
        return
      }

      if (editingStoreType) {
        await updateMutation.mutateAsync({
          id: editingStoreType.id,
          payload: buildUpdatePayload(values),
        })
      } else {
        await createMutation.mutateAsync(buildCreatePayload(values))
      }
    },
  })

  const isSubmitting =
    createMutation.isPending ||
    updateMutation.isPending ||
    formik.isSubmitting

  const getFieldError = useCallback(
    (field: keyof StoreTypeFormValues): string | undefined => {
      const show = Boolean(formik.touched[field]) || formik.submitCount > 0
      if (!show) return undefined
      const err = formik.errors[field]
      return typeof err === "string" ? err : undefined
    },
    [formik.errors, formik.submitCount, formik.touched]
  )

  const openCreateDialog = useCallback(() => {
    setEditingStoreType(null)
    setIsUploadingImage(false)
    formik.resetForm({ values: EMPTY_FORM_VALUES })
    setFormOpen(true)
  }, [formik])

  const openEditDialog = useCallback(
    (item: StoreType) => {
      setEditingStoreType(item)
      setIsUploadingImage(false)
      formik.resetForm({ values: mapStoreTypeToFormValues(item) })
      setFormOpen(true)
    },
    [formik]
  )

  const closeFormDialog = useCallback(() => {
    if (isSubmitting) return
    setFormOpen(false)
    setEditingStoreType(null)
    setIsUploadingImage(false)
    formik.resetForm({ values: EMPTY_FORM_VALUES })
  }, [formik, isSubmitting])

  const openDeleteDialog = useCallback((item: StoreType) => {
    setDeletingStoreType(item)
  }, [])

  const closeDeleteDialog = useCallback(() => {
    if (deleteMutation.isPending) return
    setDeletingStoreType(null)
  }, [deleteMutation.isPending])

  const confirmDelete = useCallback(async () => {
    if (!deletingStoreType) return
    await deleteMutation.mutateAsync(deletingStoreType.id)
  }, [deleteMutation, deletingStoreType])

  const handleFormSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      const errors = await formik.validateForm()
      const errorKeys = Object.keys(errors) as Array<keyof StoreTypeFormValues>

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
          title: tStoreTypes("feedback.validationErrorTitle"),
          description: tStoreTypes("feedback.validationErrorDescription"),
        })

        const firstEl = document.getElementById(`store-type-${errorKeys[0]}`)
        firstEl?.focus()
        return
      }

      formik.handleSubmit(e)
    },
    [formik, tStoreTypes]
  )

  const filteredStoreTypes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return storeTypes

    return storeTypes.filter((item) => {
      return (
        item.name_en.toLowerCase().includes(q) ||
        item.name_ar.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q) ||
        (item.description ?? "").toLowerCase().includes(q)
      )
    })
  }, [searchQuery, storeTypes])

  const resetFilters = useCallback(() => {
    setSearchQuery("")
    setPlaceFilter("all")
  }, [])

  return {
    storeTypes,
    filteredStoreTypes,
    isLoading,
    isFetching,
    isError,
    refetch,
    searchQuery,
    setSearchQuery,
    placeFilter,
    setPlaceFilter,
    resetFilters,
    formOpen,
    editingStoreType,
    deletingStoreType,
    isSubmitting,
    isDeleting: deleteMutation.isPending,
    isUploadingImage,
    setIsUploadingImage,
    formik,
    getFieldError,
    getDisplayName,
    openCreateDialog,
    openEditDialog,
    closeFormDialog,
    openDeleteDialog,
    closeDeleteDialog,
    confirmDelete,
    handleFormSubmit,
  }
}
