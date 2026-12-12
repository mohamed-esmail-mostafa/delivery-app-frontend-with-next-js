
import { User as UserIcon, Mail, CalendarDays, ShieldCheck, Ban, Pencil } from "lucide-react"

import useImports from "@/hooks/use-imports"
import { User } from "@/types/users"
import { Button } from "@/components/ui/button"

interface UserCardProps {
  user: User
   onEdit: (user: User) => void
}

export default function UserCard({ user,onEdit }: UserCardProps) {
  const { tUsers } = useImports()

  const roleColors: Record<User["role"], string> = {
    user: "bg-blue-500/10 text-blue-600",
    admin: "bg-purple-500/10 text-purple-600",
    "super-admin": "bg-orange-500/10 text-orange-600",
    vendor: "bg-green-500/10 text-green-600",
  }

  return (
    <div className="rounded-xl border bg-card p-5 transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted">
            {user.image ? (
              <img
                src={user.image}
                alt={user.name}
                className="size-full object-cover"
              />
            ) : (
              <UserIcon className="size-6 text-muted-foreground" />
            )}
          </div>

          <div className="min-w-0">
            <h3 className="truncate font-semibold">{user.name}</h3>
            <p className="truncate text-sm text-muted-foreground">
              {user.email}
            </p>
          </div>
        </div>

        <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${roleColors[user.role]}`}>
          {tUsers(`roles.${user.role}`)}
        </span>
      </div>

      <div className="my-4 border-t" />

      <div className="space-y-3 text-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-muted-foreground">
            <ShieldCheck className="size-4" />
            {tUsers("card.emailVerification")}
          </span>

          <span className={user.emailVerified ? "text-green-600" : "text-amber-600"}>
            {user.emailVerified
              ? tUsers("status.verified")
              : tUsers("status.unverified")}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-muted-foreground">
            <Ban className="size-4" />
            {tUsers("card.accountStatus")}
          </span>

          <span className={user.banned ? "text-red-600" : "text-green-600"}>
            {user.banned
              ? tUsers("status.banned")
              : tUsers("status.active")}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-muted-foreground">
            <CalendarDays className="size-4" />
            {tUsers("card.joinedAt")}
          </span>

          <span className="text-muted-foreground">
            {new Intl.DateTimeFormat(undefined, {
              dateStyle: "medium",
            }).format(new Date(user.createdAt))}
          </span>
        </div>


        <div className="flex justify-end">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onEdit(user)}
        >
          <Pencil className="size-4" />
          {tUsers("actions.edit")}
        </Button>
      </div>
      </div>
    </div>
  )
}
