import React from 'react'
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import InputError from "@/components/ui/input-error";
import { Label } from "@/components/ui/label";
export default function AuthForm({ formik }: any) {
    return (
        <div className='w-full md:w-xl'>
            <div>
                <Label>Name</Label>
                <Input value={formik.values.name} onChange={formik.handleChange} name="name" type="text" />
                <InputError message={formik.errors.name} />
            </div>
            <div>
                <Label>Email</Label>
                <Input value={formik.values.email} onChange={formik.handleChange} name="email" type="email" />
                <InputError message={formik.errors.email} />
            </div>

            <div>
                <Label>Password</Label>
                <Input value={formik.values.password} onChange={formik.handleChange} name="password" type="password" />
                <InputError message={formik.errors.password} />
            </div>

            <Button onClick={() => formik.handleSubmit()}>
                Register
            </Button>

        </div>
    )
}
