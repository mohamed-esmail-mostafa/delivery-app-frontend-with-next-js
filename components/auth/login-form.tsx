
import React, { useState } from "react";
import Link from "next/link";
import { FormikProps } from "formik";
import { Mail, LockKeyhole, Eye, EyeOff, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import InputError from "@/components/ui/input-error";
import { Label } from "@/components/ui/label";
import useImports from "@/hooks/use-imports";

export type LoginValues = {
    email: string;
    password: string;
};

type LoginFormProps = {
    formik: FormikProps<LoginValues>;
};

export default function LoginForm({ formik }: LoginFormProps) {
    const { tAuth } = useImports();
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="space-y-8">
            <div className="space-y-2">
                <div className="lg:hidden mb-8">
                    <h1 className="text-2xl font-bold">Your Brand</h1>
                </div>

                <h2 className="text-3xl font-bold tracking-tight">
                    {tAuth("login.title")}
                </h2>

                <p className="text-muted-foreground">
                    {tAuth("login.description")}
                </p>
            </div>

            <form
                onSubmit={formik.handleSubmit}
                className="space-y-5"
                noValidate
            >
                {/* Email */}
                <div className="space-y-2">
                    <Label htmlFor="email">
                        {tAuth("login.email")}
                    </Label>

                    <div className="relative">
                        <Mail className="absolute start-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />

                        <Input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder={tAuth("login.emailPlaceholder")}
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
                    <div className="flex items-center justify-between">
                        <Label htmlFor="password">
                            {tAuth("login.password")}
                        </Label>

                        <Link
                            href="/forgot-password"
                            className="text-xs font-medium text-primary hover:underline"
                        >
                            {tAuth("login.forgotPassword")}
                        </Link>
                    </div>

                    <div className="relative">
                        <LockKeyhole className="absolute start-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />

                        <Input
                            id="password"
                            name="password"
                            type={showPassword ? "text" : "password"}
                            autoComplete="current-password"
                            placeholder={tAuth("login.passwordPlaceholder")}
                            className="ps-10 pe-11 h-11"
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            aria-invalid={Boolean(
                                formik.touched.password && formik.errors.password
                            )}
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                            {showPassword ? (
                                <EyeOff className="size-4" />
                            ) : (
                                <Eye className="size-4" />
                            )}
                        </button>
                    </div>

                    {formik.touched.password && formik.errors.password && (
                        <InputError message={formik.errors.password} />
                    )}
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
                            {tAuth("login.submitting")}
                        </>
                    ) : (
                        tAuth("login.submit")
                    )}
                </Button>
            </form>

            <p className="text-center text-sm text-muted-foreground">
                {tAuth("login.noAccount")}{" "}
                <Link
                    href="/auth/register"
                    className="font-semibold text-primary hover:underline"
                >
                    {tAuth("login.createAccount")}
                </Link>
            </p>
        </div>
    );
}
