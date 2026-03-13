"use client";

import { SafariController } from "@/src/core/apps/types";
import { useDesktopStore } from "@/src/store/desktop-store";
import { useEffect, useState } from "react";

export function LabFolderLoginPage({ safari }: { safari: SafariController }) {
    const [user, setUser] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [error, setError] = useState<string>("");

    const loginLabfolder = useDesktopStore((s) => s.loginLabFolder);
    const labFolderAuth = useDesktopStore((s) => s.labFolderAuth);

    const login = () => {
        if (user === "user" && password === "secret") {
            loginLabfolder();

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

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (user && password) {
            login();
        }
    };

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
                    value={user}
                    onChange={(e) => setUser(e.target.value)}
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
                    disabled={!user || !password}
                    className={`w-full rounded-md bg-blue-500 py-2 text-white transition-colors ${
                        user && password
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
