"use client";

import { PICredentialsModal } from "@/src/components/apps/SafariApp/pages/component/CredentialsModal";
import { fakeDownload } from "@/src/components/apps/SafariApp/pages/component/useFakeDownload";
import { FS } from "@/src/core/fs/fs.service";
import { auroraDataset } from "@/src/core/game/aurora-dataset";
import { useDesktopStore } from "@/src/store/desktop-store";
import { useState } from "react";

export function AuroraManuscriptPage() {
    const refreshFs = useDesktopStore((s) => s.refreshFs);
    const [showModal, setShowModal] = useState<boolean>(false);

    const submit = () => {
        setShowModal(true);
    };

    const verifyData = () => {
        fakeDownload(() => {
            const state = useDesktopStore.getState();

            if (!state.progress.flags["auroraDatasetUnlocked"]) {
                FS.addDir(
                    ["home", "user", "Downloads"],
                    "Aurora_dataset",
                    auroraDataset,
                );

                state.setGameFlag("auroraDatasetUnlocked");
            }

            refreshFs();
        });
    };

    return (
        <div className="bg-background flex h-full flex-col text-(--text-primary)">
            <PICredentialsModal
                open={showModal}
                onClose={() => setShowModal(false)}
            />

            <div className="border-b border-(--border-soft) p-4 font-semibold">
                Aurora – Draft manuscript for Nature
            </div>

            <div className="flex flex-1 flex-col gap-4 p-6">
                <div className="text-green-500">
                    Status : Ready for submission
                </div>

                <div className="flex-1 overflow-auto rounded border border-(--border-soft) bg-(--window) p-4">
                    PDF viewer here
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={submit}
                        className="rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                    >
                        Submit
                    </button>

                    <button
                        onClick={verifyData}
                        className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
                    >
                        Verify Datas
                    </button>
                </div>
            </div>
        </div>
    );
}
