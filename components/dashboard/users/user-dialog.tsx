
"use client"

import { useEffect, useMemo, useState } from "react"
import { useFormik } from "formik"
import * as Yup from "yup"

import { api } from "@/lib/axios"
import { User } from "@/types/users"
import useImports from "@/hooks/use-imports"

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
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"

import { Loader2 } from "lucide-react"


interface UserDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    user?: User | null
    onSuccess: () => void
}

interface UserFormValues {
    name: string
    email: string
    password: string
    role: "user" | "admin" | "vendor"
}

export default function UserDialog({
    open,
    onOpenChange,
    user,
    onSuccess,
}: UserDialogProps) {
    const { tUsers } = useImports()
    const [serverError, setServerError] = useState("")

    const isEditing = Boolean(user)

    const initialValues: UserFormValues = useMemo(
        () => ({
            name: user?.name ?? "",
            email: user?.email ?? "",
            password: "",
            role: user?.role === "admin" ? "admin" : "user",
        }),
        [user]
    )

    const validationSchema = Yup.object({
        name: Yup.string()
            .trim()
            .required(tUsers("validation.nameRequired")),

        email: Yup.string()
            .email(tUsers("validation.emailInvalid"))
            .required(tUsers("validation.emailRequired")),

        password: isEditing
            ? Yup.string().min(8, tUsers("validation.passwordMin"))
            : Yup.string()
                .min(8, tUsers("validation.passwordMin"))
                .required(tUsers("validation.passwordRequired")),

        role: Yup.string()
            .oneOf(["user", "admin"])
            .required(),
    })

    const formik = useFormik<UserFormValues>({
        initialValues,
        enableReinitialize: true,
        validationSchema,

        onSubmit: async (values, { setSubmitting }) => {
            setServerError("")

            try {
                const payload: Partial<UserFormValues> = {
                    name: values.name.trim(),
                    email: values.email.trim(),
                    role: values.role,
                }

                if (!isEditing || values.password) {
                    payload.password = values.password
                }

                if (isEditing && user) {
                    await api.patch(`/users/${user.id}`, payload)
                } else {
                    await api.post("/users", payload)
                }

                onSuccess()
                onOpenChange(false)
                formik.resetForm()
            } catch (error: any) {
                const message =
                    error?.response?.data?.message

                setServerError(
                    Array.isArray(message)
                        ? message.join(", ")
                        : message || tUsers("states.saveError")
                )
            } finally {
                setSubmitting(false)
            }
        },
    })

    useEffect(() => {
        if (open) {
            setServerError("")
            formik.resetForm({ values: initialValues })
        }
    }, [open, initialValues])

    const handleOpenChange = (value: boolean) => {
        if (!value && !formik.isSubmitting) {
            formik.resetForm()
            setServerError("")
        }

        onOpenChange(value)
    }

    const getError = (field: keyof UserFormValues) =>
        formik.touched[field] && formik.errors[field]

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>
                        {tUsers(isEditing ? "edit.title" : "create.title")}
                    </DialogTitle>

                    <DialogDescription>
                        {tUsers(
                            isEditing
                                ? "edit.description"
                                : "create.description"
                        )}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={formik.handleSubmit} className="space-y-4">

                    {/* Name */}
                    <div className="space-y-2">
                        <Label htmlFor="name">
                            {tUsers("form.name")}
                        </Label>

                        <Input
                            id="name"
                            name="name"
                            placeholder={tUsers("form.namePlaceholder")}
                            value={formik.values.name}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            aria-invalid={Boolean(getError("name"))}
                            disabled={formik.isSubmitting}
                        />

                        {getError("name") && (
                            <p className="text-xs text-destructive">
                                {getError("name")}
                            </p>
                        )}
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                        <Label htmlFor="email">
                            {tUsers("form.email")}
                        </Label>

                        <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder={tUsers("form.emailPlaceholder")}
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            aria-invalid={Boolean(getError("email"))}
                            disabled={formik.isSubmitting}
                        />

                        {getError("email") && (
                            <p className="text-xs text-destructive">
                                {getError("email")}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div className="space-y-2">
                        <Label htmlFor="password">
                            {tUsers("form.password")}
                            {isEditing && (
                                <span className="ms-1 text-muted-foreground">
                                    ({tUsers("form.optional")})
                                </span>
                            )}
                        </Label>

                        <Input
                            id="password"
                            name="password"
                            type="password"
                            placeholder={
                                isEditing
                                    ? tUsers("form.passwordUpdatePlaceholder")
                                    : tUsers("form.passwordPlaceholder")
                            }
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            aria-invalid={Boolean(getError("password"))}
                            disabled={formik.isSubmitting}
                        />

                        {getError("password") && (
                            <p className="text-xs text-destructive">
                                {getError("password")}
                            </p>
                        )}

                        <p className="text-xs text-muted-foreground">
                            {tUsers("form.passwordHint")}
                        </p>
                    </div>

                    {/* Role */}
                    <div className="space-y-2">
                            <Label htmlFor="role">
                                {tUsers("form.role")}
                            </Label>

                            <Select
                                value={formik.values.role}
                                onValueChange={(value) =>
                                    formik.setFieldValue("role", value)
                                }
                                disabled={formik.isSubmitting}
                            >
                                <SelectTrigger
                                    id="role"
                                    className="w-full"
                                    aria-invalid={Boolean(
                                        formik.touched.role && formik.errors.role
                                    )}
                                >
                                    <SelectValue
                                        placeholder={tUsers("form.rolePlaceholder")}
                                    />
                                </SelectTrigger>

                                <SelectContent>
                                    <SelectItem value="user">
                                        {tUsers("roles.user")}
                                    </SelectItem>

                                    <SelectItem value="admin">
                                        {tUsers("roles.admin")}
                                    </SelectItem>

                                    <SelectItem value="vendor">
                                        {tUsers("roles.vendor")}
                                    </SelectItem>
                                </SelectContent>
                            </Select>

                            {formik.touched.role && formik.errors.role && (
                                <p className="text-xs text-destructive">
                                    {formik.errors.role}
                                </p>
                            )}
                        </div>

                    {/* Server Error */}
                    {serverError && (
                        <div
                            role="alert"
                            className="rounded-md bg-destructive/10 p-3 text-sm text-destructive"
                        >
                            {serverError}
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex justify-end gap-2 pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            disabled={formik.isSubmitting}
                            onClick={() => handleOpenChange(false)}
                        >
                            {tUsers("actions.cancel")}
                        </Button>

                        <Button
                            type="submit"
                            disabled={formik.isSubmitting}
                        >
                            {formik.isSubmitting && (
                                <Loader2 className="size-4 animate-spin" />
                            )}

                            {formik.isSubmitting
                                ? tUsers("actions.saving")
                                : tUsers(
                                    isEditing
                                        ? "actions.update"
                                        : "actions.create"
                                )}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}
