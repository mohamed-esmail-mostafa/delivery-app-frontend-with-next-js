import React from 'react'

interface Props {
    icon?: any;
    title?: string;
    subtitle?: string;
    children?:React.ReactNode
}

export default function PageHeader({ icon, title, subtitle, children }: Props) {
    return (
        <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg">
                {icon}
            </div>
            <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                    {title}
                </h1>
                <p className="text-slate-600 dark:text-slate-400">{subtitle}</p>
            </div>
            {children}
        </div>
    )
}
