import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input';
import InputError from '@/components/ui/input-error';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/components/ui/toast';
import useCreateStore from '@/hooks/stores/use-create-store';
import useUpdateStore from '@/hooks/stores/use-update-store';
import useImports from '@/hooks/use-imports';
import useUsers from '@/hooks/users/use-users';
import { CloudinaryImageUpload } from '@/components/ui/cloudinary-image-upload';
import { Category } from '@/types/category';
import { Place } from '@/types/places';
import { Store, StoreFormValues } from '@/types/store';
import { StoreType } from '@/types/store-type';
import { useFormik } from 'formik'
import { Loader2 } from 'lucide-react';
import React, { useEffect } from 'react'
import * as Yup from 'yup'


interface StoreDialogProps {
    open: boolean;
    setDialogOpen: (open: boolean) => void;
    storeTypes: StoreType[];
    categories: Category[];
    places: Place[];
    storeEditing?: Store | null;

}


const emptyValues: StoreFormValues = {
    userId: "",
    name: "",
    placeId: "",
    storeTypeId: "",
    address: "",
    phone: "",
    logo: "",
    latitude: "",
    longitude: "",
};






export default function StoreDialog({
    open,
    setDialogOpen,
    storeTypes,
    categories,
    places,
    storeEditing,

}: StoreDialogProps) {
    const { tPlaces, tValidations, tStores, tc, isArabic } = useImports()
    const createMutation = useCreateStore();
    const updateMutation = useUpdateStore();
    const {data:users}=useUsers()
  

    const isEditing = !!storeEditing;
    const isSubmitting =
        createMutation.isPending || updateMutation.isPending;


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
        initialValues: emptyValues,
        validationSchema,

        onSubmit: async (values) => {
            const payload = {
                userId:values.userId,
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
                if (storeEditing) {
                    await updateMutation.mutateAsync({
                        id: storeEditing.id,
                        ...payload,
                    });

                    toast.add({
                        title: tStores("dialog.successUpdate"),
                        type: "success",
                    });
                } else {
                    await createMutation.mutateAsync(payload);

                    toast.add({
                        title: tStores("dialog.successCreate"),
                        type: "success",
                    });
                }

                setDialogOpen(false);
            } catch {
                toast.add({
                    title: isEditing
                        ? tStores("dialog.errorUpdate")
                        : tStores("dialog.errorCreate"),
                    type: "error",
                });
            }
        },
    });


    useEffect(() => {
        if (!open) return;

        if (storeEditing) {
            formik.setValues({
                userId: storeEditing.userId ?? "",
                name: storeEditing.name ?? "",
                placeId: String(storeEditing.placeId ?? ""),
                storeTypeId: String(storeEditing.storeTypeId ?? ""),
                address: storeEditing.address ?? "",
                phone: storeEditing.phone ?? "",
                logo: storeEditing.logo ?? "",
                latitude: String(storeEditing.latitude ?? ""),
                longitude: String(storeEditing.longitude ?? ""),
            });
        } else {
            formik.resetForm({
                values: emptyValues,
            });
        }
    }, [open, storeEditing]);

    const handleClose = () => {
        if (isSubmitting) return;

        formik.resetForm();
        setDialogOpen(false);
    };

    const fieldLabel = (key: string) =>
        tStores(`dialog.fields.${key}`);

    

    return (
        <Dialog
            open={open}
            onOpenChange={(value) => {
                if (!value) handleClose();
            }}
        >
            <DialogContent
                dir={isArabic ? "rtl" : "ltr"}
                className=" overflow-y-auto"
            >
                <DialogHeader className='mb-5 mt-5'>
                    <DialogTitle>
                        {tStores(
                            isEditing
                                ? "dialog.editTitle"
                                : "dialog.createTitle"
                        )}
                    </DialogTitle>

                    <DialogDescription>
                        {tStores(
                            isEditing
                                ? "dialog.editDescription"
                                : "dialog.createDescription"
                        )}
                    </DialogDescription>
                </DialogHeader>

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
                            {fieldLabel("user-name")} *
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
                            <SelectTrigger className="w-full">
                                <SelectValue
                                    placeholder={tStores("dialog.placePlaceholder")}
                                />
                            </SelectTrigger>

                            <SelectContent>
                                {places?.map((place) => (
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
                                formik.setFieldTouched("storeTypeId", true);
                            }}
                        >
                            <SelectTrigger className="w-full">
                                <SelectValue
                                    placeholder={tStores("dialog.storeTypePlaceholder")}
                                />
                            </SelectTrigger>

                            <SelectContent>
                                {storeTypes?.map((type) => (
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
                        onChange={(url) => formik.setFieldValue("logo", url)}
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

                    {/* Actions */}
                    <div className="flex justify-end gap-3 pt-4">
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
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}
