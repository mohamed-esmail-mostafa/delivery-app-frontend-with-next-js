import React from 'react'

export default function SectionTitle({title,subtitle,children}:{title:string , subtitle?:string , children?:React.ReactNode}) {
  return (
    <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight">
            {title}
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
              {subtitle}
          </p>
        </div>

        {/* {isFetching && (
          <span className="size-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        )} */}
        <div>
          {children}
        </div>
      </div>
  )
}
