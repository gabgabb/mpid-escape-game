"use client";

import { SafariController } from "@/src/core/apps/types";
import { authenticate } from "@/src/core/game/users";
import { useDesktopStore } from "@/src/store/desktop-store";
import React, { useEffect, useState } from "react";

export function LabFolderLoginPage({ safari }: { safari: SafariController }) {
    const [userId, setUserId] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [error, setError] = useState<string>("");

    const loginLabfolder = useDesktopStore((s) => s.loginLabFolder);
    const labFolderAuth = useDesktopStore((s) => s.labFolderAuth);
    const setGameFlag = useDesktopStore((s) => s.setGameFlag);
    const gameFlag = useDesktopStore((s) => s.progress.flags);

    const login = () => {
        const user = authenticate(userId, password);
        if (user) {
            loginLabfolder();
            setGameFlag("userAuthenticated");

            safari.push({
                kind: "page",
                url: "https://labfolder.internal/dashboard",
            });
        } else {
            setError("Invalid credentials");
        }
    };

    useEffect(() => {
        if (labFolderAuth) {
            safari.push({
                kind: "page",
                url: "https://labfolder.internal/dashboard",
            });
        }
    }, [labFolderAuth, safari]);

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();
        if (userId && password) {
            login();
        }
    };

    useEffect(() => {
        if (gameFlag.labFolderVisited) return;
        setGameFlag("labFolderVisited");
    }, [gameFlag.labFolderVisited, setGameFlag]);

    return (
        <div className="bg-background flex h-full items-center justify-center">
            <form
                onSubmit={handleSubmit}
                className="w-95 rounded-xl border border-(--border-soft) bg-(--window) p-8 shadow-(--shadow-window) backdrop-blur-xl"
            >
                <h1 className="mb-6 text-2xl font-bold text-(--text-primary)">
                    Labfolder
                </h1>

                <input
                    placeholder="User ID"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    className="bg-background mb-4 w-full rounded-md border border-(--border-control) px-3 py-2 text-(--text-primary) outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                    placeholder="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-background mb-4 w-full rounded-md border border-(--border-control) px-3 py-2 text-(--text-primary) outline-none focus:ring-2 focus:ring-blue-500"
                />

                {error && <p className="mb-4 text-sm text-red-500">{error}</p>}

                <button
                    type="submit"
                    disabled={!userId || !password}
                    className={`w-full rounded-md bg-blue-500 py-2 text-white transition-colors ${
                        userId && password
                            ? "hover:bg-blue-600"
                            : "cursor-not-allowed opacity-50"
                    }`}
                >
                    Login
                </button>
            </form>
        </div>
    );
}
