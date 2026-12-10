"use client";

import AuthForm from "@/components/auth/auth-form";

import { toast } from "@/components/ui/toast";
import useRegister from "@/hooks/auth/use-register";
import useImports from "@/hooks/use-imports";
import { authClient } from "@/lib/auth-client";
import { useFormik } from "formik";
import * as Yup from 'yup'

export default function RegisterPage() {
  const { tValidations } = useImports()
  const {formik}=useRegister()
  // const handleRegister = async ({ values }: any) => {
  //   const { data, error } =
  //     await authClient.signUp.email({
  //       name: values.name,
  //       email: values.email,
  //       password: values.password,
  //     });
  //   if (error) {
  //     console.log(error.message);
  //     return;
  //   }
  //   console.log(data);
  // };

  // const formik = useFormik({
  //   initialValues: {
  //     name: '',
  //     email: '',
  //     password: ''
  //   },
  //   validationSchema: Yup.object({
  //     name: Yup.string().required(tValidations('required')).min(2, tValidations('min')),
  //     email: Yup.string().required(tValidations('required')).email(tValidations('not-valid-email')),
  //     password: Yup.string().required(tValidations('required')).min(2, tValidations('min')),
  //   }),
  //   onSubmit: async (values) => {
  //     const { data, error } = await authClient.signUp.email({
  //       name: values.name,
  //       email: values.email,
  //       password: values.password,
  //     })

  //     if (error) {
  //       console.log(error.message);
        
  //       toast.add({
  //         title:"Errpr",
  //         description:"DEs"
  //       })

  //       return;
  //     }

  //     console.log(data);
  //      toast.add({
  //         title:"Succee",
  //         description:"DEs"
  //       })
  //   }
  // })

  return (
    <div className="flex justify-center items-center h-screen">
      <AuthForm formik={formik} />
    </div>
  );
}
