
"use client"

import useAuth from "@/hooks/auth/use-auth"
import { LogIn, UserRound, LogOut, Settings, ChevronDown } from "lucide-react"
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
import { Avatar, AvatarBadge } from "./avatar"

export default function AuthMenu() {
  const { isAuthenticated, user, signOut } = useAuth()
  const { tAuth } = useImports()

  if (!isAuthenticated) {
    return (
      <Link
        href="/auth/login"
        className="
          inline-flex h-10 items-center justify-center gap-2
          rounded-lg bg-primary px-4
          text-sm font-semibold text-primary-foreground
          shadow-sm transition-all duration-200
          hover:bg-primary/90 hover:shadow-md
          active:scale-[0.98]
        "
      >
        <LogIn className="size-4" />
        {tAuth("menu.login")}
      </Link>
    )
  }

  const userName = user?.name?.trim() || tAuth("menu.myAccount")
  const userInitial = userName.charAt(0).toUpperCase()

  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger
          className="
          group inline-flex h-11 items-center gap-2.5
          rounded-xl border border-border/70
          bg-background px-2.5
          transition-all duration-200
          hover:border-primary/30 hover:bg-accent/60
          focus-visible:outline-none focus-visible:ring-2
          focus-visible:ring-ring focus-visible:ring-offset-2
        "
        >
          <Avatar className="size-8 border border-border/60">
            <span className="flex size-full items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
              {userInitial}
            </span>
            <AvatarBadge className="border-2 border-background bg-emerald-500" />
          </Avatar>

          <span className="hidden max-w-32 truncate text-sm font-medium sm:block">
            {userName}
          </span>

          <ChevronDown className="size-4 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180" />
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="end"
          sideOffset={10}
          className="w-64 rounded-xl border-border/70 p-2 shadow-xl"
        >
          {/* User information */}
          <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
            <Avatar className="size-10 shrink-0">
              <span className="flex size-full items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                {userInitial}
              </span>
            </Avatar>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">
                {userName}
              </p>

              {user?.email && (
                <p className="truncate text-xs text-muted-foreground">
                  {user.email}
                </p>
              )}
            </div>
          </div>

          <DropdownMenuSeparator className="my-2" />

          {/* Account links */}
          <DropdownMenuGroup>
            <DropdownMenuLabel className="px-2 text-xs font-medium text-muted-foreground">
              {tAuth("menu.myAccount")}
            </DropdownMenuLabel>

            {user?.role === "admin" ? <DropdownMenuItem >
              <Link
                href="/dashbord"
                className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2.5"
              >
                <UserRound className="size-4 text-muted-foreground" />
                <span>{tAuth("menu.dashboard")}</span>
              </Link>
            </DropdownMenuItem> : null}


            <DropdownMenuItem >
              <Link
                href="/profile"
                className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2.5"
              >
                <UserRound className="size-4 text-muted-foreground" />
                <span>{tAuth("menu.profile")}</span>
              </Link>
            </DropdownMenuItem>

            <DropdownMenuItem >
              <Link
                href="/settings"
                className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2.5"
              >
                <Settings className="size-4 text-muted-foreground" />
                <span>{tAuth("menu.settings")}</span>
              </Link>
            </DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator className="my-2" />

          {/* Logout */}
          <DropdownMenuItem
            variant="destructive"
            onClick={() => signOut()}
           
            className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2.5"
          >
            <LogOut className="size-4" />
            <span>{tAuth("menu.logout")}</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* <button onClick={() => signOut()}>fsdafsd</button> */}
    </div>
  )
}
