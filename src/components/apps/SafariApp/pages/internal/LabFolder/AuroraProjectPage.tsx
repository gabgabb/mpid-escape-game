import { SafariController } from "@/src/core/apps/types";

export function AuroraProjectPage({ safari }: { safari: SafariController }) {
    return (
        <div className="bg-background flex h-full flex-col overflow-y-auto text-(--text-primary)">
            <div className="border-b border-(--border-soft) p-4 font-semibold">
                Aurora
            </div>

            <div className="space-y-4 p-6">
                <div
                    className="cursor-pointer rounded border border-(--border-soft) bg-(--window) p-4 shadow transition-colors hover:bg-(--bg-row-even)"
                    onClick={() =>
                        safari.push({
                            kind: "page",
                            url: "https://labfolder.internal/dashboard/projects/aurora/manuscript",
                        })
                    }
                >
                    <div className="font-semibold">
                        Draft manuscript for Nature
                    </div>

                    <div className="text-(--text-secondary)">
                        Status : Ready for submission
                    </div>
                </div>

                <div className="rounded border border-dashed border-(--border-soft) bg-(--window)/60 p-4 opacity-70 shadow">
                    <div className="flex items-center gap-2 font-semibold">
                        🔒 Raw dataset
                    </div>
                    <div className="text-(--text-secondary)">
                        Access restricted — PI validation required
                    </div>
                </div>

                <div className="rounded border border-(--border-soft) bg-(--window)/80 p-4 shadow">
                    <div className="font-semibold">scRNA-seq analysis</div>
                    <div className="text-(--text-secondary)">
                        Last run: 3 days ago
                    </div>
                </div>

                <div className="rounded border border-yellow-500/40 bg-yellow-500/10 p-4 shadow">
                    <div className="font-semibold text-yellow-600">
                        Data inconsistency detected
                    </div>
                    <div className="text-sm text-yellow-700">
                        Some replicates show unexpected variance
                    </div>
                </div>

                <div className="rounded border border-(--border-soft) bg-(--window)/80 p-4 shadow">
                    <div className="font-semibold">
                        Organoid culture experiment
                    </div>
                    <div className="text-(--text-secondary)">
                        Status: Completed
                    </div>
                </div>
            </div>
        </div>
    );
}
