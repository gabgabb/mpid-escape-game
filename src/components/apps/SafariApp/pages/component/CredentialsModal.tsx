"use client";

import { authenticate } from "@/src/core/game/users";
import { useDesktopStore } from "@/src/store/desktop-store";
import React, { useState } from "react";

export function PICredentialsModal({
    open,
    onCloseAction,
}: {
    open: boolean;
    onCloseAction: () => void;
}) {
    const [id, setId] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [error, setError] = useState<string>("");
    const [rejected, setRejected] = useState<boolean>(false);

    const setPIAuthenticated = useDesktopStore((s) => s.setPIAuthenticated);

    if (!open) return null;

    const submit = () => {
        const user = authenticate(id, password);

        if (!user) {
            setError("Invalid credentials");
        } else if (user && user.role !== "PD") {
            setError("Only the PI can submit this manuscript");
        } else {
            setPIAuthenticated();
            setRejected(true);
        }
    };

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();
        if (id && password) submit();
    };

    return (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="w-95 rounded-xl border border-(--border-soft) bg-(--window) p-8 shadow-(--shadow-window)">
                {!rejected && (
                    <form onSubmit={handleSubmit}>
                        <h1 className="mb-6 text-xl font-bold text-(--text-primary)">
                            PI credentials required
                        </h1>

                        <input
                            placeholder="PI ID"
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
                                className="flex-1 rounded-md bg-(--button-secondary-bg) py-2"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={!id || !password}
                                className={`flex-1 rounded-md bg-red-500 py-2 text-white ${
                                    id && password
                                        ? "hover:bg-red-600"
                                        : "cursor-not-allowed opacity-50"
                                }`}
                            >
                                Submit
                            </button>
                        </div>
                    </form>
                )}

                {rejected && (
                    <div className="space-y-4">
                        <h2 className="text-lg font-bold text-red-500">
                            Editor Decision
                        </h2>

                        <p className="text-(--text-primary)">
                            We regret to inform you that your manuscript cannot
                            be accepted.
                        </p>

                        <div className="bg-background rounded-md p-3 text-sm">
                            <p className="mb-2 font-semibold">
                                Reasons for rejection:
                            </p>

                            <ul className="list-disc space-y-1 pl-4 text-(--text-secondary)">
                                <li>Image duplication detected</li>
                                <li>Raw data request could not be satisfied</li>
                                <li> Please verify the data </li>
                            </ul>
                        </div>

                        <button
                            onClick={onCloseAction}
                            className="w-full rounded-md bg-blue-500 py-2 text-white hover:bg-blue-600"
                        >
                            Close
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
