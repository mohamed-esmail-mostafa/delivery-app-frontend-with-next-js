'use client'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import PageHeader from '@/components/ui/page-header'
import usePlaces from '@/hooks/places/use-places'
import useStoreTypes from '@/hooks/store-types/use-store-types'
import { api } from '@/lib/axios'
import React, { useEffect, useState } from 'react'

export default function page() {
    const { data, isLoading, error, refetch } = usePlaces()
    const {data:store_types , isLoading:store_types_loading}=useStoreTypes()
    const [showDialog,setShowDialog]=useState(false)
    console.log(store_types)
    return (
        <div>
            <PageHeader title="places">
                <Button onClick={()=>setShowDialog(true)}>add Place</Button>
            </PageHeader>

            {isLoading ? (<>loading</>) : (
                <div className='grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3'>
                    {data?.map((place:any) =>(
                        <Card>
                            <CardContent>
                                {place.name}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            <Dialog open={showDialog} onOpenChange={()=>setShowDialog(false)}>
                <DialogHeader></DialogHeader>
                <DialogContent>
                    <div>
                        <Label>Place Name</Label>
                        <Input  />
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}
