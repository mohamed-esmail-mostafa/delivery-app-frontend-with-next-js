
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";

import { toast } from "@/components/ui/toast";
import useImports from "@/hooks/use-imports";
import { authClient } from "@/lib/auth-client";

import type { LoginValues } from "@/components/auth/login-form";

export default function useLogin() {
    const router = useRouter();
    const { tValidations, tAuth } = useImports();

    const formik = useFormik<LoginValues>({
        initialValues: {
            email: "",
            password: "",
        },

        validationSchema: Yup.object({
            email: Yup.string()
                .trim()
                .required(tValidations("required"))
                .email(tValidations("not-valid-email")),

            password: Yup.string()
                .required(tValidations("required"))
                .min(8, tValidations("min")),
        }),

        onSubmit: async (values) => {
            try {
                const { data, error } = await authClient.signIn.email({
                    email: values.email.trim(),
                    password: values.password,
                });

                if (error) {
                    console.error("Login error:", error);

                    toast.add({
                        title: tAuth("login.errorTitle"),
                        description: error.message,
                    });

                    return;
                }

                console.log("Login successful:", data);

                toast.add({
                    title: tAuth("login.successTitle"),
                    description: tAuth("login.successDescription"),
                });

                router.replace("/dashboard");

            } catch (error) {
                console.error("Unexpected login error:", error);

                toast.add({
                    title: tAuth("login.errorTitle"),
                    description: tAuth("login.unexpectedError"),
                });
            }
        },
    });

    return { formik };
}
