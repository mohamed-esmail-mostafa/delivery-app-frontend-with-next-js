
"use client"

import useAuth from "@/hooks/auth/use-auth"
import { LogIn, User, LogOut, Settings } from "lucide-react"
import Link from "next/link"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "./dropdown-menu"
import useImports from "@/hooks/use-imports"

export default function AuthMenu() {
  const { isAuthenticated, user, signOut } = useAuth()
  const { tAuth } = useImports()

  if (!isAuthenticated) {
    return (
      <Link
        href="/auth/login"
        className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
      >
        <LogIn className="size-4" />
        {tAuth("menu.login")}
      </Link>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm hover:bg-accent">
        <User className="size-4" />
        <span>{user?.name ?? tAuth("menu.myAccount")}</span>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            {user?.name ?? tAuth("menu.myAccount")}
          </DropdownMenuLabel>

          <DropdownMenuSeparator />

          <DropdownMenuItem>
            <Link href="/profile" className="flex w-full items-center gap-2">
              <User className="size-4" />
              {tAuth("menu.profile")}
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem>
            <Link href="/settings" className="flex w-full items-center gap-2">
              <Settings className="size-4" />
              {tAuth("menu.settings")}
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          variant="destructive"
          onClick={() => signOut()}
        >
          <LogOut className="size-4" />
          {tAuth("menu.logout")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
