import React, { ReactNode } from "react";

export function ToolbarButton({
    children,
    label,
}: {
    children: React.ReactNode;
    label?: string;
}) {
    return (
        <button
            type="button"
            title={label}
            className="rounded px-2 py-1 text-sm hover:bg-gray-200/50"
        >
            {children}
        </button>
    );
}

export function IconButton({ icon }: { icon: string }) {
    return (
        <button type="button" className="rounded p-1 hover:bg-gray-200/50">
            {icon}
        </button>
    );
}

export function HeaderButton({ children }: { children: ReactNode }) {
    return (
        <button className="rounded p-1 hover:bg-(--border-soft)">
            {children}
        </button>
    );
}
