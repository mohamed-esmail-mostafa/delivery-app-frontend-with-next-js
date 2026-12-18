
import UserCard from "./user-card"

import useImports from "@/hooks/use-imports"
import { User, UsersResponse } from "@/types/users"
import { Users } from "lucide-react"

interface UsersGridProps {
  users: UsersResponse
  onEdit: (user: User) => void
}

export default function UsersGrid({ users ,onEdit}: UsersGridProps) {
  const { tUsers } = useImports()

  if (!users.data.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
        <Users className="mb-3 size-10 text-muted-foreground" />
        <h3 className="font-semibold">{tUsers("empty.title")}</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {tUsers("empty.description")}
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {users?.data.map((user) => (
        <UserCard key={user.id} user={user} onEdit={onEdit} />
      ))}
    </div>
  )
}
