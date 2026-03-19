"use client";

import { SafariController } from "@/src/core/apps/types";
import { useDesktopStore } from "@/src/store/desktop-store";
import { useEffect, useState } from "react";

const TEXT = [
    "Reconstruction of the initial decision chain is incomplete.",
    "Downstream consequences remain unquantified.",
    "Multiple ethical inconsistencies have been detected.",
    "A secondary impact analysis is now required.",
];

export function AifPage({ safari }: { safari: SafariController }) {
    const [lines, setLines] = useState<string[]>([]);
    const [currentText, setCurrentText] = useState<string>("");
    const [lineIndex, setLineIndex] = useState<number>(0);
    const [charIndex, setCharIndex] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(false);
    const [loadingText, setLoadingText] = useState<string>(
        "ACCESS IMPACT FILES",
    );

    const state = useDesktopStore.getState();

    const done = lineIndex >= TEXT.length;

    useEffect(() => {
        if (done) return;

        const timeout = setTimeout(() => {
            const currentLine = TEXT[lineIndex];

            if (charIndex < currentLine.length) {
                setCurrentText((prev) => prev + currentLine[charIndex]);
                setCharIndex(charIndex + 1);
            } else {
                setLines((prev) => [...prev, currentLine]);
                setCurrentText("");
                setCharIndex(0);
                setLineIndex(lineIndex + 1);
            }
        }, 35);

        return () => clearTimeout(timeout);
    }, [charIndex, done, lineIndex]);

    return (
        <div className="bg-background flex h-full flex-col overflow-y-auto pb-10">
            <div className="mt-20 flex flex-col items-center justify-center gap-14 px-6 font-mono">
                <h1 className="text-lg tracking-widest text-yellow-500 [data-theme='dark']:text-yellow-400">
                    SECONDARY IMPACT ANALYSIS REQUIRED
                </h1>

                <div className="w-full max-w-100 space-y-2 text-left text-sm text-green-700 drop-shadow-[0_0_2px_rgba(34,197,94,0.3)] [data-theme='dark']:text-green-300 [data-theme='dark']:drop-shadow-[0_0_6px_rgba(34,197,94,0.5)]">
                    {lines.map((line, i) => (
                        <p key={i}>{line}</p>
                    ))}

                    {currentText && (
                        <p>
                            {currentText}
                            <span className="ml-1 animate-pulse">|</span>
                        </p>
                    )}
                </div>

                {done && (
                    <button
                        className="flex items-center gap-2 rounded-xl border border-green-700 bg-green-600 px-6 py-3 font-medium text-white shadow-md transition-all hover:scale-105 hover:bg-green-700 hover:shadow-lg [data-theme='dark']:border-green-400 [data-theme='dark']:bg-green-500 [data-theme='dark']:text-white [data-theme='dark']:shadow-[0_0_20px_rgba(34,197,94,0.2)]"
                        onClick={() => {
                            setLoading(true);
                            setLoadingText("LOADING...");
                            setTimeout(() => {
                                state.setGameFlag("aif-visited");
                                safari.push({
                                    kind: "page",
                                    url: "https://qcm.internal/",
                                });
                            }, 5000);
                        }}
                    >
                        {loading && (
                            <div className="size-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        )}
                        {loadingText}
                    </button>
                )}
            </div>
        </div>
    );
}
