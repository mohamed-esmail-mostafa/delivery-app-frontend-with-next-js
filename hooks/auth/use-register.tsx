
import { toast } from "@/components/ui/toast";
import useImports from "@/hooks/use-imports";
import { authClient } from "@/lib/auth-client";
import { useFormik } from "formik";
import * as Yup from "yup";
import type { RegisterValues } from "@/components/auth/register-form";

export default function useRegister() {
    const { tValidations, tAuth } = useImports();

    const formik = useFormik<RegisterValues>({
        initialValues: {
            name: "",
            email: "",
            password: "",
        },

        validationSchema: Yup.object({
            name: Yup.string()
                .trim()
                .required(tValidations("required"))
                .min(2, tValidations("min")),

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
                const { data, error } = await authClient.signUp.email({
                    name: values.name.trim(),
                    email: values.email.trim(),
                    password: values.password,
                });

                if (error) {
                    console.error("Registration error:", error);

                    toast.add({
                        title: tAuth("register.errorTitle"),
                        description: error.message,
                    });

                    return;
                }

                console.log("Registered user:", data);

                const { data: session, error: sessionError } =
                    await authClient.getSession();

                if (sessionError) {
                    console.error("Session error:", sessionError);
                }

                console.log("Current session:", session);

                toast.add({
                    title: tAuth("register.successTitle"),
                    description: tAuth("register.successDescription"),
                });

            } catch (error) {
                console.error("Unexpected registration error:", error);

                toast.add({
                    title: tAuth("register.errorTitle"),
                    description: tAuth("register.unexpectedError"),
                });
            }
        },
    });

    return { formik };
}
