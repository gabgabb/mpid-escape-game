"use client";

import { useEffect, useState } from "react";

export function CsvViewer({ content }: { content: string }) {
    const [rows, setRows] = useState<string[][]>([]);

    useEffect(() => {
        if (!content) return;

        const delimiter = content.includes(";") ? ";" : ",";

        const parsed = content
            .split("\n")
            .filter((line) => line.trim() !== "")
            .map((line) => line.split(delimiter));

        setRows(parsed);
    }, [content]);

    if (rows.length === 0) {
        return <div className="p-4 text-(--text-secondary)">Empty CSV</div>;
    }

    return (
        <div className="bg-background h-full w-full overflow-auto">
            <table className="w-full text-sm">
                <thead>
                    <tr className="bg-background">
                        {rows[0].map((cell, i) => (
                            <th
                                key={i}
                                className="border border-(--border-control) px-3 py-2 text-left font-black text-(--text-primary)"
                            >
                                {cell}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {rows.slice(1).map((row, i) => (
                        <tr
                            key={i}
                            className={` ${i % 2 === 0 ? "bg-background" : "bg-(--bg-row-even)"} transition-colors hover:bg-(--border-control)`}
                        >
                            {row.map((cell, j) => (
                                <td
                                    key={j}
                                    className="border border-(--border-control) px-3 py-1.5 text-(--text-primary)"
                                >
                                    {cell}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
