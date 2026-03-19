"use client";

import { gameEngine } from "@/src/core/game/game-engine";
import { authenticate } from "@/src/core/game/users";
import { useDesktopStore } from "@/src/store/desktop-store";
import React, { useState } from "react";

export function COCredentialsModal({
    open,
    conversationId,
    selectConversation,
    onCloseAction,
}: {
    open: boolean;
    conversationId: string | null;
    selectConversation: (id: string) => void;
    onCloseAction: () => void;
}) {
    const [id, setId] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [error, setError] = useState<string>("");
    const [granted, setGranted] = useState<boolean>(false);

    const unlockConversation = useDesktopStore((s) => s.unlockConversation);

    if (!open || !conversationId) return null;

    const submit = () => {
        const user = authenticate(id, password);

        if (!user) {
            setError("Invalid credentials");
        } else if (user.role !== "CO") {
            setError("Only the Compliance Officer can access this channel");
        } else {
            unlockConversation(conversationId);
            setGranted(true);
        }
    };

    const openConversation = () => {
        selectConversation(conversationId);

        const state = useDesktopStore.getState();
        if (state.progress.flags["ethicsGroupUnlocked"]) return onCloseAction();

        state.progress.flags["ethicsGroupUnlocked"] = true;
        gameEngine.trigger("end-act-1");
        onCloseAction();
    };

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();
        if (id && password) submit();
    };

    return (
        <div className="absolute inset-0 top-10 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="w-95 rounded-xl border border-(--border-soft) bg-(--window) p-8 shadow-(--shadow-window)">
                {!granted && (
                    <form onSubmit={handleSubmit}>
                        <h1 className="mb-6 text-xl font-bold text-(--text-primary)">
                            Compliance Officer Credentials
                        </h1>

                        <p className="mb-4 text-sm text-(--text-secondary)">
                            This channel is restricted to compliance clearance.
                        </p>

                        <input
                            placeholder="User ID"
                            value={id}
                            onChange={(e) => setId(e.target.value)}
                            className="bg-background mb-4 w-full rounded-md border border-(--border-control) px-3 py-2 text-(--text-primary)"
                        />

                        <input
                            placeholder="Password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="bg-background mb-4 w-full rounded-md border border-(--border-control) px-3 py-2 text-(--text-primary)"
                        />

                        {error && (
                            <p className="mb-4 text-sm text-red-500">{error}</p>
                        )}

                        <div className="flex gap-2">
                            <button
                                type="button"
                                onClick={onCloseAction}
                                className="flex-1 rounded-md bg-red-500 py-2 text-white hover:bg-red-600"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={!id || !password}
                                className={`flex-1 rounded-md bg-blue-500 py-2 text-white transition-colors ${
                                    id && password
                                        ? "hover:bg-blue-600"
                                        : "cursor-not-allowed! opacity-50"
                                }`}
                            >
                                Authenticate
                            </button>
                        </div>
                    </form>
                )}

                {granted && (
                    <div className="space-y-4">
                        <h2 className="text-lg font-bold text-green-500">
                            Access Granted
                        </h2>

                        <p className="text-(--text-primary)">
                            Compliance clearance verified.
                        </p>

                        <div className="bg-background rounded-md p-3 text-sm">
                            <p className="mb-2 font-semibold text-(--text-secondary)">
                                Channel unlocked:
                            </p>

                            <ul className="list-disc space-y-1 pl-4 text-(--text-secondary)">
                                <li>Ethics discussion logs</li>
                                <li>Compliance investigation notes</li>
                                <li>Internal communications</li>
                            </ul>
                        </div>

                        <button
                            onClick={openConversation}
                            className="w-full rounded-md bg-blue-500 py-2 text-white hover:bg-blue-600"
                        >
                            Open Channel
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
