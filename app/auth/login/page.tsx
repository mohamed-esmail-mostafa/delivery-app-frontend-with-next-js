'use client'
import AuthForm from '@/components/auth/auth-form'
import useLogin from '@/hooks/auth/use-login'
import React from 'react'

export default function page() {
  const {formik}=useLogin()
  return (
    <div>
        <AuthForm formik={formik} />
    </div>
  )
}
