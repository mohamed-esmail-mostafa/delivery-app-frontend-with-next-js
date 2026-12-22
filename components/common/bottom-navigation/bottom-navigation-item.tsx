import { cn } from 'cn'
import Link from 'next/link'
import React from 'react'

export default function BottomNavigationItem({ link, icon, label }: any) {
    return (
        <Link
            href={link}
            className={cn(
                "group flex min-h-[3.75rem] flex-col items-center justify-center gap-1 rounded-2xl px-1 py-1.5 text-[10px] font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary/50",

            )}
        >
            <span
                className={cn(
                    "flex size-8 items-center justify-center rounded-xl transition-all duration-200",

                )}
            >
                {icon}
            </span>

            <span className="max-w-full truncate leading-none">
                {label}
            </span>
        </Link>
    )
}
