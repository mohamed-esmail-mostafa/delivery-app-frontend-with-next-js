'use client'
import React from 'react'
import BottomNavigationItem from './bottom-navigation-item'
import { Home, ShoppingCart, User2Icon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function BottomNavigation() {
    const { t } = useTranslation("home")
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 md:hidden">
        <div className="flex justify-between items-center px-5 relative rounded-[2rem] border border-border/70 bg-background/85 p-2 shadow-[0_8px_35px_rgba(0,0,0,0.12)] backdrop-blur-2xl dark:shadow-[0_8px_35px_rgba(0,0,0,0.35)]">
        <BottomNavigationItem link={"/"} icon={<Home />} label={t("bottomNav.home")} />
        <BottomNavigationItem link={"/cart"} icon={<ShoppingCart />} label={t("bottomNav.cart")} />
        <BottomNavigationItem link={"/cart"} icon={<User2Icon />} label={t("bottomNav.account")} />
        
        </div>
    </div>
  )
}
