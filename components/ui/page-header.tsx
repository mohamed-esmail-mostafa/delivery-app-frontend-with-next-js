
import React from "react";
import { LayoutDashboard } from "lucide-react";

interface Props {
  icon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export default function PageHeader({
  icon,
  title,
  subtitle,
  children,
}: Props) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8">
      {/* Header Content */}
      <div className="flex items-center gap-4 min-w-0">
        {/* Icon */}
        {/* <div className="flex size-12 sm:size-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/10">
          {icon ?? <LayoutDashboard size={26} strokeWidth={1.8} />}
        </div> */}

        {/* Title & Subtitle */}
        <div className="min-w-0 space-y-1">
          <h1 className="text-xl sm:text-md lg:text-xl font-bold tracking-tight text-slate-900 dark:text-white truncate">
            {title}
          </h1>

          {subtitle && (
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Actions */}
      {children && (
        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          {children}
        </div>
      )}
    </div>
  );
}
