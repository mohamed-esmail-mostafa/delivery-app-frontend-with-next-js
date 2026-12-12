
"use client";

import RegisterForm from "@/components/auth/register-form";
import useRegister from "@/hooks/auth/use-register";

export default function RegisterPage() {
    const { formik } = useRegister();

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
                    <div className="text-5xl font-bold leading-tight">
                        Build something amazing.
                    </div>
                    <p className="text-lg text-primary-foreground/75">
                        Create your account and get access to everything
                        you need in one place.
                    </p>
                </div>

                <p className="text-sm text-primary-foreground/60">
                    © {new Date().getFullYear()} Your Brand. All rights reserved.
                </p>
            </section>

            {/* Form Section */}
            <section className="flex items-center justify-center p-5 sm:p-10">
                <div className="w-full max-w-md">
                    <RegisterForm formik={formik} />
                </div>
            </section>
        </main>
    );
}
