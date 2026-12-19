import { Button } from '@/components/ui/button';
import { CloudinaryImageUpload } from '@/components/ui/cloudinary-image-upload';
import { Input } from '@/components/ui/input';
import InputError from '@/components/ui/input-error';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import usePlaces from '@/hooks/places/use-places';
import useStoreTypes from '@/hooks/store-types/use-store-types';
import useUpdateStore from '@/hooks/stores/use-update-store';
import useImports from '@/hooks/use-imports';
import useUsers from '@/hooks/users/use-users';
import { Place } from '@/types/places';
import { StoreType } from '@/types/store-type';
import { Loader2 } from 'lucide-react';
import React from 'react'

export default function UpdateStoreForm({ formik }: any) {
    const { tStores } = useImports()
    const { data: places = [] } = usePlaces()
    const { data: storeTypes = [] } = useStoreTypes();
    const { data: users } = useUsers()
    const updateMutation = useUpdateStore();
    const isSubmitting = updateMutation.isPending;
    const fieldLabel = (key: string) =>
        tStores(`dialog.fields.${key}`);
    return (
        <div>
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



                <Button
                    type="submit"
                    disabled={isSubmitting}
                >
                    {isSubmitting && (
                        <Loader2 className="h-4 w-4 animate-spin me-2" />
                    )}

                    {tStores("dialog.updateButton")}
                </Button>
            </form>
        </div>
    )
}
