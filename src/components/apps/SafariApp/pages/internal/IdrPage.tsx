"use client";

import { SafariController } from "@/src/core/apps/types";
import { gameEngine } from "@/src/core/game/game-engine";
import { useDesktopStore } from "@/src/store/desktop-store";
import clsx from "clsx";
import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

type Animal = {
    id: string;
    label: string;
    img: string;
};

type Phase = "idle" | "resolved" | "button" | "loading";

const ANIMALS: Animal[] = [
    { id: "mouse", label: "Mouse", img: "/animals/mouse.webp" },
    { id: "rat", label: "Rat", img: "/animals/rat.webp" },
    { id: "chicken", label: "Chicken", img: "/animals/chicken.webp" },
    { id: "fish", label: "Fish", img: "/animals/fish.webp" },
    { id: "hamster", label: "Hamster", img: "/animals/hamster.webp" },
    { id: "goat", label: "Goat", img: "/animals/goat.webp" },
    { id: "donkey", label: "Donkey", img: "/animals/donkey.webp" },
];

const CORRECT = ["mouse", "rat", "hamster", "donkey"];

export function IdrPage({ safari }: { safari: SafariController }) {
    const [slots, setSlots] = useState<(Animal | null)[]>([
        null,
        null,
        null,
        null,
    ]);

    const [error, setError] = useState<boolean>(false);
    const [success, setSuccess] = useState<boolean>(false);
    const [dragged, setDragged] = useState<Animal | null>(null);
    const [draggedId, setDraggedId] = useState<string | null>(null);
    const [hoveredSlot, setHoveredSlot] = useState<number | null>(null);
    const [phase, setPhase] = useState<Phase>("idle");
    const [loadingText, setLoadingText] = useState<string>('"Initializing..."');
    const [numFailed, setNumFailed] = useState<number>(0);

    const state = useDesktopStore.getState();
    const isResolved = state.progress.flags["idr-resolved"];

    function onDrop(index: number) {
        if (!dragged) return;

        const newSlots = [...slots];

        const existingIndex = newSlots.findIndex((s) => s?.id === dragged.id);

        if (existingIndex !== -1) {
            newSlots[existingIndex] = null;
        }

        newSlots[index] = dragged;

        setSlots(newSlots);
        setDragged(null);
    }

    function removeSlot(index: number) {
        const newSlots = [...slots];
        newSlots[index] = null;
        setSlots(newSlots);
    }

    function validate() {
        const filledSlots = slots.filter((s) => s !== null);
        state.setGameFlag("idr-used");

        if (filledSlots.length < 4) {
            toast.error("You must fill all 4 slots before validating", {
                autoClose: 2000,
                containerId: "safari",
                toastId: "not-enough-slots",
            });
            return;
        }

        const ids = slots.map((s) => s?.id);
        const ok = ids.every((id, i) => id === CORRECT[i]);

        setError(!ok);
        setSuccess(ok);

        if (ok) {
            toast.success("Congratulations, you validated the sequence!", {
                autoClose: 4000,
                containerId: "safari",
            });

            setTimeout(() => {
                setPhase("resolved");
                setPhase("button");
            }, 9000);
        } else {
            toast.error("The sequence is not correct.", {
                autoClose: 4000,
                containerId: "safari",
            });
            if (numFailed === 1) {
                gameEngine.trigger("help-idr-1");
            }
            if (numFailed === 2) {
                gameEngine.trigger("help-idr-2");
            }
            if (numFailed === 3) {
                gameEngine.trigger("help-idr-3");
            }
            setNumFailed(numFailed + 1);
        }
    }

    useEffect(() => {
        if (isResolved) {
            safari.push({
                kind: "page",
                url: "https://aif.internal/",
            });
        }
    }, [isResolved, safari]);

    return (
        <div
            className={clsx(
                "bg-background flex h-full flex-col items-center overflow-y-auto p-8 pb-20 text-(--text-primary)",
                draggedId && "cursor-grabbing",
            )}
        >
            <div
                className={clsx(
                    "flex flex-col items-center transition-all duration-500",
                    phase !== "idle" &&
                        "pointer-events-none opacity-40 blur-sm",
                )}
            >
                <h1 className="mb-2 text-2xl font-bold">
                    INTERNAL DECISION RECONSTRUCTION
                </h1>

                <p className="mb-8 text-sm text-(--text-secondary)">
                    Reconstruct the experimental justification chain
                </p>

                <div className="mb-10 flex items-center gap-4">
                    {slots.map((slot, i) => (
                        <div key={i} className="flex items-center">
                            <div
                                onDragOver={(e) => {
                                    e.preventDefault();
                                    setHoveredSlot(i);
                                }}
                                onDragLeave={() => setHoveredSlot(null)}
                                onDrop={() => {
                                    onDrop(i);
                                    setHoveredSlot(null);
                                }}
                                className={clsx(
                                    "relative flex h-24 w-24 items-center justify-center rounded-xl border border-(--border-control) bg-(--window) shadow-lg backdrop-blur-md transition-all duration-200",
                                    hoveredSlot === i &&
                                        "scale-105 border-blue-400 bg-blue-500/10",
                                    !slot && hoveredSlot !== i && "opacity-70",
                                    slot && "border-(--border-control)",
                                )}
                            >
                                {slot ? (
                                    <>
                                        <Image
                                            src={slot.img}
                                            alt={slot.label}
                                            width={100}
                                            height={100}
                                            draggable={false}
                                            className="pointer-events-none h-full w-full rounded-lg object-cover select-none"
                                        />

                                        <button
                                            onClick={() => removeSlot(i)}
                                            className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-xs text-white hover:bg-black"
                                        >
                                            <span className="pb-0.5 text-base">
                                                ×
                                            </span>
                                        </button>
                                    </>
                                ) : (
                                    <span className="text-(--text-tertiary)">
                                        Drop
                                    </span>
                                )}
                            </div>

                            {i < 3 && (
                                <div className="mx-3 text-(--text-secondary)">
                                    →
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <button
                    onClick={validate}
                    className="mb-6 rounded-lg border border-(--border-control) bg-(--button-secondary-bg) px-6 py-2 hover:bg-(--button-secondary-hover)"
                >
                    Validate sequence
                </button>

                {error && !success && (
                    <div className="mb-6 rounded-lg border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                        Justification chain incoherent, this sequence does not
                        explain why the decision was made.
                    </div>
                )}

                {success && (
                    <div className="mb-6 rounded-lg border border-green-400/40 bg-green-500/10 px-4 py-3 text-sm text-green-400">
                        Ethical approval was replaced by procedural momentum. At
                        no point did the decision explicitly occur.
                    </div>
                )}
                <div className="flex flex-wrap justify-center gap-4">
                    {ANIMALS.map((animal: Animal) => {
                        const isUsed = slots.some((s) => s?.id === animal.id);

                        return (
                            <div
                                style={{
                                    transform:
                                        draggedId === animal.id
                                            ? "rotate(2deg)"
                                            : undefined,
                                }}
                                key={animal.id}
                                draggable
                                onDragStart={(e) => {
                                    if (isUsed) {
                                        e.preventDefault();
                                        return;
                                    }

                                    setDragged(animal);
                                    setTimeout(() => {
                                        setDraggedId(animal.id);
                                    }, 10);
                                }}
                                onDragEnd={() => {
                                    setDragged(null);
                                    setDraggedId(null);
                                    setHoveredSlot(null);
                                }}
                                className={clsx(
                                    "rounded-xl border p-2 shadow-lg backdrop-blur-md transition-all duration-200 select-none",
                                    "border-(--border-control) bg-(--window)",

                                    isUsed &&
                                        draggedId !== animal.id &&
                                        "cursor-not-allowed opacity-30",

                                    !isUsed &&
                                        draggedId === null &&
                                        "cursor-grab hover:scale-105 hover:border-(--border-control)",

                                    draggedId === animal.id &&
                                        "scale-110 cursor-grabbing opacity-50 ring-2 ring-blue-400",

                                    draggedId &&
                                        draggedId !== animal.id &&
                                        !isUsed &&
                                        "opacity-70",
                                )}
                            >
                                <Image
                                    src={animal.img}
                                    alt={animal.label}
                                    width={100}
                                    height={100}
                                    className="pointer-events-none h-20 w-20 rounded-md object-cover select-none"
                                />
                                <p className="mt-1 text-center text-xs text-(--text-secondary)">
                                    {animal.label}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
            {phase !== "idle" && (
                <div className="pointer-events-auto absolute inset-0 flex items-center justify-center">
                    {phase === "button" && (
                        <button
                            onClick={() => {
                                setPhase("loading");

                                setTimeout(() => {
                                    setLoadingText(
                                        "Reconstructing decision pathway...",
                                    );
                                }, 800);

                                setTimeout(() => {
                                    setLoadingText(
                                        "Analyzing procedural deviations...",
                                    );
                                }, 1800);

                                setTimeout(() => {
                                    setLoadingText(
                                        "Cross-referencing ethical compliance...",
                                    );
                                }, 2800);

                                setTimeout(() => {
                                    setLoadingText(
                                        "Detecting implicit bias patterns...",
                                    );
                                }, 3800);

                                setTimeout(() => {
                                    setLoadingText(
                                        "Finalizing impact assessment...",
                                    );
                                }, 4800);

                                setTimeout(() => {
                                    state.setGameFlag("idr-resolved");
                                    gameEngine.trigger("end-act-2");
                                    safari.push({
                                        kind: "page",
                                        url: "https://aif.internal/",
                                    });
                                }, 6000);
                            }}
                            className="rounded-xl border border-green-700 bg-green-600 px-6 py-3 font-medium text-white shadow-md transition-all hover:scale-105 hover:bg-green-600 [data-theme='dark']:border-green-400 [data-theme='dark']:bg-green-500 [data-theme='dark']:text-white [data-theme='dark']:shadow-[0_0_20px_rgba(34,197,94,0.2)]"
                        >
                            Confirm decision trace
                        </button>
                    )}

                    {phase === "loading" && (
                        <div className="flex flex-col items-center gap-4 font-mono text-green-300">
                            <div className="h-10 w-10 animate-spin rounded-full border-2 border-green-400 border-t-transparent" />

                            <p className="text-sm tracking-wide">
                                {loadingText}
                            </p>

                            <div className="h-1 w-64 overflow-hidden rounded-full bg-white/10">
                                <div className="h-full w-full animate-[progress_6s_linear] bg-green-400" />
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
