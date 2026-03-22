"use client";

import { CsvViewer } from "@/src/components/apps/PreviewApp/CsvViewer";
import { FileStorage } from "@/src/core/fs/fileStorage";
import { resolvePublicPath } from "@/src/helpers/publicPathResolve.helpers";
import DOMPurify from "dompurify";
import Markdown from "marked-react";
import { useEffect, useState } from "react";

export function TextFileViewer({
    file,
}: {
    file: { name: string; path: string[] };
}) {
    const [content, setContent] = useState("");
    const [mode, setMode] = useState<"render" | "source">("render");

    const ext = file.name.split(".").pop()?.toLowerCase();
    const isCode =
        ext === "html" || ext === "py" || ext === "R" || ext === "pynb";

    const isMarkdown = ext === "md";
    const isText =
        ext === "txt" || ext === "css" || ext === "h5ad" || ext === "rtf";
    const isCsv = ext === "csv";

    useEffect(() => {
        let cancelled = false;

        async function load() {
            try {
                const publicPath = resolvePublicPath(file);

                if (publicPath) {
                    const res = await fetch(publicPath);
                    if (!res.ok) throw new Error("Fetch failed");

                    const text = await res.text();

                    if (!cancelled) setContent(text);
                    return;
                }

                const text = await FileStorage.readText([
                    ...file.path,
                    file.name,
                ]);

                if (!cancelled) setContent(text);
            } catch {
                if (!cancelled) setContent("Error loading file");
            }
        }

        load();

        return () => {
            cancelled = true;
        };
    }, [file.name, file.path.join("/")]);

    if (isCode) {
        const clean = DOMPurify.sanitize(content);

        return (
            <div
                data-testid="html-preview"
                className="flex h-full w-full flex-col gap-4 overflow-auto p-3"
            >
                <button
                    onClick={() =>
                        setMode((m) => (m === "render" ? "source" : "render"))
                    }
                    className="bg-background rounded-md px-3 py-1 text-sm font-semibold text-(--text-primary) transition-all hover:bg-(--border-soft)"
                >
                    {mode === "render" ? "View source" : "Render HTML"}
                </button>
                {mode === "source" ? (
                    <div
                        className="prose bg-background h-full w-full resize-none overflow-auto rounded-xl border-(--border-control) p-4 font-mono text-sm text-(--text-primary)"
                        dangerouslySetInnerHTML={{ __html: clean }}
                    />
                ) : (
                    <textarea
                        value={content}
                        readOnly
                        className="prose bg-background h-full w-full resize-none overflow-auto rounded-xl border-(--border-control) p-4 font-mono text-sm text-(--text-primary) outline-none"
                    />
                )}
            </div>
        );
    }

    if (isCsv) {
        return <CsvViewer content={content} />;
    }

    if (isText) {
        return (
            <div
                data-testid="text-preview"
                className="h-full w-full overflow-auto p-4"
            >
                <textarea
                    value={content}
                    readOnly
                    className="bg-background h-full w-full resize-none rounded-xl border border-(--border-control) p-3 font-mono text-(--text-primary) outline-none"
                />
            </div>
        );
    }

    if (isMarkdown) {
        return (
            <div
                data-testid="markdown-preview"
                className="prose bg-background h-full w-full max-w-none overflow-auto p-6"
            >
                <Markdown value={content} gfm={true} />
            </div>
        );
    }

    return (
        <div className="flex h-full items-center justify-center text-white/50">
            Unsupported file type
        </div>
    );
}
