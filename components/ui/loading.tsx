
import React from "react";
import { LoaderCircle } from "lucide-react";
import useImports from "@/hooks/use-imports";

interface LoadingProps {
    message?: string;
}

export default function Loading({
    message
    
}: LoadingProps) {
    const {tc}=useImports()
     const loadingMessage = message || tc("loading.message");
    return (
        <div
            role="status"
            aria-live="polite"
            aria-label={message}
            className="
                fixed inset-0 z-9999
                flex items-center justify-center
                bg-background/60
                backdrop-blur-[3px]
            "
        >
            <div
                className="
                    flex min-w-40 flex-col
                    items-center justify-center gap-4
                    rounded-2xl border border-border/60
                    bg-card/95 px-8 py-7
                    shadow-xl shadow-black/5
                "
            >
                <div className="relative flex items-center justify-center">
                    <div className="
                        h-12 w-12 rounded-full
                        border-[3px] border-primary/15
                    " />

                    <LoaderCircle
                        className="
                            absolute h-12 w-12
                            animate-spin text-primary
                        "
                        strokeWidth={2.5}
                    />
                </div>

                <div className="space-y-1 text-center">
                    <p className="text-sm font-semibold text-foreground">
                        {message}
                    </p>

                    <p className="text-xs text-muted-foreground">
                        {tc("loading.please_wait")}
                    </p>
                </div>
            </div>
        </div>
    );
}
