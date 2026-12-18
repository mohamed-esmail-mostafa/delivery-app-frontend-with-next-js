
"use client"

import { useState, type ReactNode } from "react"

import DashboardBottomNav from "@/components/dashboard/dashboard-bottom-nav"
import DashboardHeader from "@/components/dashboard/dashboard-header"
import DashboardSidebar from "@/components/dashboard/dashboard-sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"

interface DashboardShellProps {
  children: ReactNode
}

export default function DashboardShell({ children }: DashboardShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <TooltipProvider>
      <div className="flex h-dvh w-full overflow-hidden bg-background text-foreground">
        <DashboardSidebar
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        />

        <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
          <DashboardHeader />

          <main
            id="dashboard-main"
            className="min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain scroll-smooth px-4 py-5 pb-24 md:px-6 md:py-6 md:pb-8"
          >
            <div className="mx-auto w-full">
              {children}
            </div>
          </main>
        </div>

        <DashboardBottomNav />
      </div>
    </TooltipProvider>
  )
}
