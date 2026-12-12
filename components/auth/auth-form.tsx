
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import InputError from "@/components/ui/input-error";
import { Label } from "@/components/ui/label";

type AuthFormProps = {
    formik: any;
};

export default function AuthForm({ formik }: AuthFormProps) {
    return (
        <div className="w-full max-w-md mx-auto">
            <form
                onSubmit={formik.handleSubmit}
                className="space-y-5 rounded-2xl border bg-card p-6 sm:p-8 shadow-sm"
            >
                <div className="space-y-1 mb-6">
                    <h2 className="text-2xl font-bold tracking-tight">
                        Create an account
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        Enter your information to get started.
                    </p>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="name">Full name</Label>
                    <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="John Doe"
                        value={formik.values.name}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        aria-invalid={Boolean(
                            formik.touched.name && formik.errors.name
                        )}
                    />
                    {formik.touched.name && (
                        <InputError message={formik.errors.name} />
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="email">Email address</Label>
                    <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="name@example.com"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        aria-invalid={Boolean(
                            formik.touched.email && formik.errors.email
                        )}
                    />
                    {formik.touched.email && (
                        <InputError message={formik.errors.email} />
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Create a strong password"
                        value={formik.values.password}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        aria-invalid={Boolean(
                            formik.touched.password && formik.errors.password
                        )}
                    />
                    {formik.touched.password && (
                        <InputError message={formik.errors.password} />
                    )}
                    <p className="text-xs text-muted-foreground">
                        Password must be at least 8 characters.
                    </p>
                </div>

                <Button
                    type="submit"
                    className="w-full"
                    disabled={formik.isSubmitting}
                >
                    {formik.isSubmitting ? "Creating account..." : "Create account"}
                </Button>
            </form>
        </div>
    );
}
