'use client'
import { Button } from '@/components/ui/button'
import PageHeader from '@/components/ui/page-header'
import useImports from '@/hooks/use-imports'
import useUsers from '@/hooks/users/use-users'
import React, { useState } from 'react'
import { Loader2, Plus, RefreshCw } from "lucide-react"
import UsersGrid from '@/components/dashboard/users/users-grid'
import { User } from '@/types/users'
import UserDialog from '@/components/dashboard/users/user-dialog'



export default function users_page() {
    const { data, isLoading, isError, refetch, isFetching } = useUsers()
    const [isModalOpen , setIsModalOpen] = useState(false)
    const [editingUser, setEditingUser] = useState<User | null>(null)
    const {tUsers}=useImports()
    
const handleCreate = () => {
    setEditingUser(null)
    setIsModalOpen(true)
  }

  const handleEdit = (user: User) => {
    setEditingUser(user)
    setIsModalOpen(true)
  }

  const handleDialogSuccess = () => {
    refetch()
  }

  return (
     <div className="space-y-6">
      <PageHeader
        title={tUsers("page.title")}
        subtitle={tUsers("page.description")}
      >
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => refetch()}
            disabled={isFetching}
            aria-label={tUsers("actions.refresh")}
          >
            <RefreshCw
              className={`size-4 ${isFetching ? "animate-spin" : ""}`}
            />
          </Button>

          <Button
        
            onClick={() => setIsModalOpen(true)}
            
            aria-label={tUsers("create.title")}
          >
            
            <Plus />
            <span>{tUsers("create.title")}</span>
          </Button>

          {/* <CreateUserDialog /> */}
        </div>
      </PageHeader>

      {isLoading ? (
        <div className="flex min-h-60 items-center justify-center">
          <Loader2 className="size-8 animate-spin text-muted-foreground" />
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed py-16">
          <p className="text-sm text-destructive">
            {tUsers("states.error")}
          </p>

          <Button variant="outline" onClick={() => refetch()}>
            {tUsers("actions.retry")}
          </Button>
        </div>
      ) : (
        <>
          <div className="text-sm text-muted-foreground">
            {tUsers("page.totalUsers", { count: data.length })}
          </div>

          <UsersGrid users={data} onEdit={handleEdit} />
        </>
      )}


      <UserDialog
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        user={editingUser}
        onSuccess={handleDialogSuccess}
      />
    </div>
  )
}
