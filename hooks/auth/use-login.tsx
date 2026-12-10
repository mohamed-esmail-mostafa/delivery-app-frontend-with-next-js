import React from 'react'
import { toast } from "@/components/ui/toast";
import useImports from "@/hooks/use-imports";
import { authClient } from "@/lib/auth-client";
import { useFormik } from "formik";
import * as Yup from 'yup'


export default function useLogin() {
     const { tValidations } = useImports()
      const formik = useFormik({
          initialValues: {
            name: '',
            email: '',
            password: ''
          },
          validationSchema: Yup.object({
            name: Yup.string().required(tValidations('required')).min(2, tValidations('min')),
            email: Yup.string().required(tValidations('required')).email(tValidations('not-valid-email')),
            password: Yup.string().required(tValidations('required')).min(2, tValidations('min')),
          }),
          onSubmit: async (values) => {
            const { data, error } = await authClient.signIn.email({
            
              email: values.email,
              password: values.password,
            })
      
            if (error) {
              console.log(error.message);
              
              toast.add({
                title:"Errpr",
                description:"DEs"
              })
      
              return;
            }
      
            console.log(data);
             toast.add({
                title:"Succee",
                description:"DEs"
              })
          }
        })
  return {
    formik
  }
}
