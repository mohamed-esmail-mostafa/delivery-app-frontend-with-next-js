"use client"

import { useState } from "react"
import { Home, LayoutGrid } from "lucide-react"
import { useTranslation } from "react-i18next"

import DashboardNavLink from "@/components/dashboard/dashboard-nav-link"
import LanguageSwitcher from "@/components/ui/language-switcher"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import ThemeSwitcher from "@/components/ui/theme-switcher"
import useDashboardLinks from "@/hooks/common/use-dashboard-links"
import { cn } from "@/lib/utils"
import AuthMenu from "../ui/auth-menu"
import Link from "next/link"
import useImports from "@/hooks/use-imports"

export default function DashboardBottomNav() {
  const { t } = useTranslation("dashboard")
  const { tc } = useImports()
  const { bottomNavLinks, secondaryLinks, groupedLinks, isLinkActive } =
    useDashboardLinks()
  const [sheetOpen, setSheetOpen] = useState(false)

  const isSecondaryActive = secondaryLinks.some((link) =>
    isLinkActive(link.href, link.exact)
  )

  return (
    // <nav
    //   aria-label={t("bottomNav.ariaLabel")}
    //   className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-lg md:hidden"
    // >
    //   <ul className="mx-auto grid max-w-lg grid-cols-5 items-center gap-1">
    //     {bottomNavLinks.map((link) => (
    //       <li key={link.id} className="min-w-0">
    //         <DashboardNavLink
    //           link={link}
    //           isActive={isLinkActive(link.href, link.exact)}
    //           variant="bottom"
    //         />
    //       </li>
    //     ))}

    //     <li className="min-w-0">
    //       <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
    //         <SheetTrigger
    //           render={
    //             <button
    //               type="button"
    //               aria-label={t("bottomNav.more")}
    //               className={cn(
    //                 "flex min-h-11 w-full min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-1.5 text-[11px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
    //                 sheetOpen || isSecondaryActive
    //                   ? "font-semibold text-primary"
    //                   : "text-muted-foreground hover:text-foreground"
    //               )}
    //             />
    //           }
    //         >
    //           <span
    //             className={cn(
    //               "flex h-7 w-11 items-center justify-center rounded-full transition-colors",
    //               sheetOpen || isSecondaryActive
    //                 ? "bg-primary text-primary-foreground shadow-xs"
    //                 : "bg-transparent"
    //             )}
    //           >
    //             <LayoutGrid className="size-4 shrink-0" aria-hidden="true" />
    //           </span>
    //           <span className="max-w-full truncate">{t("bottomNav.more")}</span>
    //         </SheetTrigger>

    //         <SheetContent
    //           side="bottom"
    //           className="max-h-[85dvh] gap-0 rounded-t-2xl border-t border-border bg-background px-0 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))]"
    //         >
    //           <div
    //             aria-hidden="true"
    //             className="mx-auto mb-1 h-1.5 w-10 rounded-full bg-primary/25"
    //           />

    //           <SheetHeader className="border-b border-border px-5 pb-3 text-start">
    //             <SheetTitle className="text-base font-semibold text-foreground">
    //               {t("bottomNav.menuTitle")}
    //             </SheetTitle>
    //             <SheetDescription className="text-xs text-muted-foreground">
    //               {t("bottomNav.menuDescription")}
    //             </SheetDescription>
    //           </SheetHeader>

    //           <div className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-4 py-4">
    //             {groupedLinks.map((group) => (
    //               <div key={group.id} className="space-y-1.5">
    //                 <p className="px-3 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
    //                   {group.label}
    //                 </p>
    //                 <ul className="space-y-1">
    //                   {group.items.map((link) => (
    //                     <li key={link.id}>
    //                       <DashboardNavLink
    //                         link={link}
    //                         isActive={isLinkActive(link.href, link.exact)}
    //                         variant="sheet"
    //                         onNavigate={() => setSheetOpen(false)}
    //                       />
    //                     </li>
    //                   ))}
    //                 </ul>
    //               </div>
    //             ))}

    //             <Separator />

    //             <div className="space-y-3 rounded-2xl border border-border bg-muted/40 p-3.5">
    //               {/* <DashboardUserCard /> */}
    //               <AuthMenu />

    //               <div className="grid grid-cols-2 gap-2">
    //                 <ThemeSwitcher
    //                   variant="outline"
    //                   showLabel
    //                   className="h-10 w-full justify-center rounded-xl border-border/80 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
    //                 />
    //                 <LanguageSwitcher
    //                   variant="outline"
    //                   showIcon
    //                   className="h-10 w-full justify-center rounded-xl border-border/80 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
    //                 />
    //               </div>
    //             </div>
    //           </div>
    //         </SheetContent>
    //       </Sheet>
    //     </li>
    //   </ul>
    // </nav>
    <div className="fixed bottom-0 right-0 left-0 h-18 z-40 border-t border-border bg-background/95 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-lg md:hidden">


      <div className="flex justify-between items-center">
        <Link href="dashboard" className="flex flex-col items-center justify-center">
          <Home />
          <span>
            {tc("home")}
          </span>
        </Link>






        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
           <SheetTrigger
              render={
               <button
                 type="button"
                 aria-label={t("bottomNav.more")}
                 className={cn(
                   "flex min-h-11 w-full min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-1.5 text-[11px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                   sheetOpen || isSecondaryActive
                     ? "font-semibold text-primary"
                     : "text-muted-foreground hover:text-foreground"
                 )}
               />
             }
           >
             <span
               className={cn(
                 "flex h-7 w-11 items-center justify-center rounded-full transition-colors",
                 sheetOpen || isSecondaryActive
                   ? "bg-primary text-primary-foreground shadow-xs"
                   : "bg-transparent"
               )}
               >
                 <LayoutGrid className="size-4 shrink-0" aria-hidden="true" />
               </span>
               <span className="max-w-full truncate">{t("bottomNav.more")}</span>
             </SheetTrigger>

             <SheetContent
               side="bottom"
               className="max-h-[85dvh] gap-0 rounded-t-2xl border-t border-border bg-background px-0 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))]"
             >
               <div
                 aria-hidden="true"
                 className="mx-auto mb-1 h-1.5 w-10 rounded-full bg-primary/25"
               />

               <SheetHeader className="border-b border-border px-5 pb-3 text-start">
                 <SheetTitle className="text-base font-semibold text-foreground">
                   {t("bottomNav.menuTitle")}
                 </SheetTitle>
                 <SheetDescription className="text-xs text-muted-foreground">
                   {t("bottomNav.menuDescription")}
                 </SheetDescription>
             </SheetHeader>

             <div className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-4 py-4">
               {groupedLinks.map((group) => (
                 <div key={group.id} className="space-y-1.5">
                   <p className="px-3 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                     {group.label}
                   </p>
                   <ul className="space-y-1">
                     {group.items.map((link) => (
                       <li key={link.id}>
                         <DashboardNavLink
                           link={link}
                           isActive={isLinkActive(link.href, link.exact)}
                           variant="sheet"
                           onNavigate={() => setSheetOpen(false)}
                         />
                        </li>
                     ))}
    /                </ul>
                   </div>
                 ))}

                 <Separator />

                 <div className="space-y-3 rounded-2xl border border-border bg-muted/40 p-3.5">
                   {/* <DashboardUserCard /> */}
                   <AuthMenu />

                   <div className="grid grid-cols-2 gap-2">
                     <ThemeSwitcher
                       variant="outline"
                       showLabel
                       className="h-10 w-full justify-center rounded-xl border-border/80 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                     />
                     <LanguageSwitcher
                       variant="outline"
                       showIcon
                       className="h-10 w-full justify-center rounded-xl border-border/80 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                     />
                   </div>
                 </div>
               </div>
             </SheetContent>
           </Sheet>

         <Link href="dashboard" className="flex flex-col items-center justify-center">
          <Home />
          <span>
            {tc("home")}
          </span>
        </Link>
      </div>
    </div>
  )
}
