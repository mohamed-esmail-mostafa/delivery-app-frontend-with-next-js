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
            <form
                onSubmit={formik.handleSubmit}
                className="space-y-5"
            >

                <div className="space-y-2">
                    <Label>
                        {fieldLabel("name")} *
                    </Label>

                    <Input
                        name="name"
                        placeholder={tStores("dialog.namePlaceholder")}
                        value={formik.values.name}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    />

                    <InputError message={formik.errors.name} />
                </div>

                {/* users */}
                <div className="space-y-2">
                    <Label>
                        {fieldLabel("selectStoreOwner")} *
                    </Label>

                    <Select
                        value={formik.values.userId}
                        onValueChange={(value) => {
                            formik.setFieldValue("userId", value);
                            formik.setFieldTouched("userId", true);
                        }}
                    >
                        <SelectTrigger className="w-full">
                            <SelectValue
                                placeholder={tStores("dialog.userPlaceholder")}
                            />
                        </SelectTrigger>

                        <SelectContent>
                            {(Array.isArray(users)
                                ? users
                                : ((users as { data?: { id: string; name: string }[] } | undefined)?.data ?? [])
                            ).map((user) => (
                                <SelectItem
                                    key={user.id}
                                    value={String(user.id)}
                                >
                                    {user.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>


                    <InputError message={formik.errors.userId} />
                </div>

                {/* Place */}
                <div className="space-y-2">
                    <Label>
                        {fieldLabel("place")} *
                    </Label>

                    <Select
                        value={formik.values.placeId}
                        onValueChange={(value) => {
                            formik.setFieldValue("placeId", value);
                            formik.setFieldTouched("placeId", true);
                        }}
                    >
                        {/* <SelectTrigger className="w-full">
                            <SelectValue
                                placeholder={tStores("dialog.placePlaceholder")}
                            />
                        </SelectTrigger> */}

                        <SelectTrigger className="w-full">
                            <SelectValue placeholder={tStores("dialog.placePlaceholder")}>
                                {places.find(
                                    (place: Place) => String(place.id) === formik.values.placeId
                                )?.name ?? tStores("dialog.placePlaceholder")}
                            </SelectValue>
                        </SelectTrigger>

                        <SelectContent>
                            {places?.map((place: Place) => (
                                <SelectItem
                                    key={place.id}
                                    value={String(place.id)}
                                >
                                    {place.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>




                    <InputError message={formik.errors.placeId} />
                </div>

                {/* Store Type */}
                <div className="space-y-2">
                    <Label>
                        {fieldLabel("storeType")} *
                    </Label>

                    <Select
                        value={formik.values.storeTypeId}
                        onValueChange={(value) => {
                            formik.setFieldValue("storeTypeId", value);
                            // formik.setFieldTouched("storeTypeId", true);
                        }}
                    >
                        <SelectTrigger className="w-full">
                            <SelectValue
                                placeholder={tStores("dialog.storeTypePlaceholder")}
                            />
                        </SelectTrigger>

                        <SelectContent>
                            {storeTypes?.map((type: StoreType) => (
                                <SelectItem
                                    key={type.id}
                                    value={String(type.id)}
                                >
                                    {type.name_ar}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <InputError message={formik.errors.storeTypeId} />
                </div>

                {/* Address */}
                <div className="space-y-2">
                    <Label>
                        {fieldLabel("address")}
                    </Label>

                    <Input
                        name="address"
                        placeholder={tStores("dialog.addressPlaceholder")}
                        value={formik.values.address}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    />
                    <InputError message={formik.errors.address} />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                    <Label>
                        {fieldLabel("phone")}
                    </Label>

                    <Input
                        name="phone"
                        placeholder={tStores("dialog.phonePlaceholder")}
                        dir="ltr"
                        value={formik.values.phone}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    />


                    <InputError message={formik.errors.phone} />

                </div>

                {/* Logo */}
                {/* <CloudinaryImageUpload
                    id="store-logo"
                    label={fieldLabel("logo")}
                    variant="logo"
                    folder="stores/logos"
                    value={formik.values.logo}
                    onChange={(url) => formik.setFieldValue("logo", url)}
                /> */}

                {/* Logo */}
                <CloudinaryImageUpload
                    id="store-logo"
                    label={fieldLabel("logo")}
                    variant="logo"
                    folder="stores/logos"
                    value={formik.values.logo}
                    onChange={(uploaded) => {
                        formik.setFieldValue("logo", uploaded?.url ?? "")
                    }}
                />


                {/* Coordinates */}
                {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>
                                {fieldLabel("latitude")}
                            </Label>

                            <Input
                                name="latitude"
                                type="number"
                                step="any"
                                dir="ltr"
                                placeholder={tStores("dialog.latitudePlaceholder")}
                                value={formik.values.latitude}
                                onChange={formik.handleChange}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>
                                {fieldLabel("longitude")}
                            </Label>

                            <Input
                                name="longitude"
                                type="number"
                                step="any"
                                dir="ltr"
                                placeholder={tStores("dialog.longitudePlaceholder")}
                                value={formik.values.longitude}
                                onChange={formik.handleChange}
                            />
                        </div>
                    </div> */}
                <Button
                    type="submit"
                    disabled={isSubmitting}
                >
                    {isSubmitting && (
                        <Loader2 className="h-4 w-4 animate-spin me-2" />
                    )}

                    {tStores("dialog.updateButton")}
                </Button>
                {/* Actions */}
                {/* <div className="flex justify-end gap-3 pt-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleClose}
                        disabled={isSubmitting}
                    >
                        {tc("cancel")}
                    </Button>

                    <Button
                        type="submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting && (
                            <Loader2 className="h-4 w-4 animate-spin me-2" />
                        )}

                        {tStores(
                            isEditing
                                ? "dialog.updateButton"
                                : "dialog.createButton"
                        )}
                    </Button>
                </div> */}
            </form>
        </Suspense>
    )
}
