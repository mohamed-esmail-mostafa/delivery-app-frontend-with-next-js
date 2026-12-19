"use client";

import { useSearchParams } from "next/navigation";
import useImports from '@/hooks/use-imports';
import useUsers from '@/hooks/users/use-users';
import { CloudinaryImageUpload } from '@/components/ui/cloudinary-image-upload';
import { Place } from '@/types/places';
import { Store, StoreFormValues } from '@/types/store';
import { StoreType } from '@/types/store-type';
import { useFormik } from 'formik'
import { Loader2, StoreIcon } from 'lucide-react';
import * as Yup from 'yup'
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import InputError from '@/components/ui/input-error';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/components/ui/toast';
import useCreateStore from '@/hooks/stores/use-create-store';
import usePlaces from '@/hooks/places/use-places';
import useStoreTypes from '@/hooks/store-types/use-store-types';
import PageHeader from '@/components/ui/page-header';
import Link from 'next/link';
import useUpdateStore from "@/hooks/stores/use-update-store";
import { Suspense } from "react";
import StoreForm from "@/components/dashboard/stores/update-store-form";
import UpdateStoreForm from "@/components/dashboard/stores/update-store-form";


export default function UpdateStorePage() {
    const searchParams = useSearchParams();
    const storeData = searchParams.get("data");
    const store = storeData ? JSON.parse(storeData) : null;



    const { tValidations, tStores } = useImports()
    const { data: users } = useUsers()
    const updateMutation = useUpdateStore();
    const { data: places = [] } = usePlaces()
    const { data: storeTypes = [] } = useStoreTypes();
    const isSubmitting = updateMutation.isPending;
    const validationSchema = Yup.object({
        name: Yup.string()
            .min(3, tValidations("minLength", { count: 3 }))
            .max(100, tValidations("maxLength", { count: 100 }))
            .required(tValidations("required")),

        placeId: Yup.string()
            .required(tValidations("required")),

        storeTypeId: Yup.string()
            .required(tValidations("required")),

        address: Yup.string()
            .min(5, tValidations("minLength", { count: 5 })),

        phone: Yup.string()
            .matches(
                /^[0-9+]{7,20}$/,
                {
                    message: tValidations("invalidPhone"),
                    excludeEmptyString: true,
                }
            ),
    });


    const formik = useFormik<StoreFormValues>({
        initialValues: {
            userId: store.userId.toString(),
            name: store.name,
            placeId: store.placeId,
            storeTypeId: store.storeTypeId,
            address: store.address,
            phone: store.phone,
            logo: store.logo,
            latitude: store.latitude,
            longitude: store.longitude,
        },

        validationSchema,

        onSubmit: async (values) => {
            const payload = {
                userId: values.userId,
                name: values.name.trim(),
                placeId: Number(values.placeId),
                storeTypeId: Number(values.storeTypeId),
                address: values.address || undefined,
                phone: values.phone || undefined,
                logo: values.logo || undefined,
                latitude: values.latitude
                    ? Number(values.latitude)
                    : undefined,
                longitude: values.longitude
                    ? Number(values.longitude)
                    : undefined,
            };

            try {
                await updateMutation.mutateAsync({
                    id: store.id,
                    ...payload,
                });

                toast.add({
                    title: tStores("dialog.successUpdate"),
                    type: "success",
                });
            } catch {
                toast.add({
                    title: tStores("dialog.errorCreate"),
                    type: "error",
                });
            }
        },
    });

    const fieldLabel = (key: string) =>
        tStores(`dialog.fields.${key}`);
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PageHeader
                icon={<StoreIcon />}
                title={tStores("dialog.editTitle")} subtitle={tStores("dialog.editDescription")}>
                <Link href={'/dashboard/stores'}>
                    <Button>{tStores("show-stores")}</Button>
                </Link>
            </PageHeader>
          <UpdateStoreForm formik={formik} />
        </Suspense>
    )
}
