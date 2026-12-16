
import React from "react";
import { FormikProps } from "formik";
import { UserRound, Mail, LockKeyhole, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import InputError from "@/components/ui/input-error";
import { Label } from "@/components/ui/label";
import useImports from "@/hooks/use-imports";
import Link from "next/link";

export type RegisterValues = {
    name: string;
    email: string;
    password: string;
};

type RegisterFormProps = {
    formik: FormikProps<RegisterValues>;
};

export default function RegisterForm({ formik }: RegisterFormProps) {
    const { tAuth } = useImports();

    return (
        <div className="space-y-8">
            <div className="space-y-2">
                <div className="lg:hidden mb-8">
                    <h1 className="text-2xl font-bold">Your Brand</h1>
                </div>

                <h2 className="text-3xl font-bold tracking-tight">
                    {tAuth("register.title")}
                </h2>

                <p className="text-muted-foreground">
                    {tAuth("register.description")}
                </p>
            </div>

            <form
                onSubmit={formik.handleSubmit}
                className="space-y-5"
                noValidate
            >
                {/* Name */}
                <div className="space-y-2">
                    <Label htmlFor="name">
                        {tAuth("register.name")}
                    </Label>

                    <div className="relative">
                        <UserRound className="absolute start-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />

                        <Input
                            id="name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            placeholder={tAuth("register.namePlaceholder")}
                            className="ps-10 h-11"
                            value={formik.values.name}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            aria-invalid={Boolean(
                                formik.touched.name && formik.errors.name
                            )}
                        />
                    </div>

                    {formik.touched.name && formik.errors.name && (
                        <InputError message={formik.errors.name} />
                    )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                    <Label htmlFor="email">
                        {tAuth("register.email")}
                    </Label>

                    <div className="relative">
                        <Mail className="absolute start-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />

                        <Input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder={tAuth("register.emailPlaceholder")}
                            className="ps-10 h-11"
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            aria-invalid={Boolean(
                                formik.touched.email && formik.errors.email
                            )}
                        />
                    </div>

                    {formik.touched.email && formik.errors.email && (
                        <InputError message={formik.errors.email} />
                    )}
                </div>

                {/* Password */}
                <div className="space-y-2">
                    <Label htmlFor="password">
                        {tAuth("register.password")}
                    </Label>

                    <div className="relative">
                        <LockKeyhole className="absolute start-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />

                        <Input
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="new-password"
                            placeholder={tAuth("register.passwordPlaceholder")}
                            className="ps-10 h-11"
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            aria-invalid={Boolean(
                                formik.touched.password && formik.errors.password
                            )}
                        />
                    </div>

                    {formik.touched.password && formik.errors.password && (
                        <InputError message={formik.errors.password} />
                    )}

                    <p className="text-xs text-muted-foreground">
                        {tAuth("register.passwordHint")}
                    </p>
                </div>

                {/* Submit */}
                <Button
                    type="submit"
                    className="w-full h-11 font-semibold"
                    disabled={formik.isSubmitting}
                >
                    {formik.isSubmitting ? (
                        <>
                            <Loader2 className="size-4 animate-spin" />
                            {tAuth("register.submitting")}
                        </>
                    ) : (
                        tAuth("register.submit")
                    )}
                </Button>
            </form>

            <p className="text-center text-sm text-muted-foreground">
                {tAuth("register.terms")}
            </p>

              <p className="text-center text-sm text-muted-foreground">
                {tAuth("register.haveAccount")}{" "}
                <Link
                    href="/auth/login"
                    className="font-semibold text-primary hover:underline"
                >
                    {tAuth("register.login")}
                </Link>
            </p>
        </div>
    );
}
