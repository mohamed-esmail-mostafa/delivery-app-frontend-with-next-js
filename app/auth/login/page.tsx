
"use client";

import React from "react";
import LoginForm from "@/components/auth/login-form";
import useLogin from "@/hooks/auth/use-login";

export default function LoginPage() {
    const { formik } = useLogin();

    return (
        <main className="min-h-screen grid lg:grid-cols-2 bg-background">
            {/* Brand Section */}
            <section className="hidden lg:flex flex-col justify-between p-12 bg-primary text-primary-foreground">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        Your Brand
                    </h1>
                    <p className="mt-2 text-primary-foreground/70">
                        Your digital experience starts here.
                    </p>
                </div>

                <div className="max-w-lg space-y-5">
                    <h2 className="text-5xl font-bold leading-tight">
                        Welcome back.
                    </h2>

                    <p className="text-lg text-primary-foreground/75">
                        Sign in to continue managing your account
                        and accessing your workspace.
                    </p>
                </div>

                <p className="text-sm text-primary-foreground/60">
                    © {new Date().getFullYear()} Your Brand. All rights reserved.
                </p>
            </section>

            {/* Login Form */}
            <section className="flex items-center justify-center p-5 sm:p-10">
                <div className="w-full max-w-md">
                    <LoginForm formik={formik} />
                </div>
            </section>
        </main>
    );
}
