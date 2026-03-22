"use client";

import { PICredentialsModal } from "@/src/components/apps/SafariApp/pages/component/CredentialsModal";
import { fakeDownload } from "@/src/components/apps/SafariApp/pages/component/useFakeDownload";
import { CvSkeleton } from "@/src/components/CvSkeleton";
import { FS } from "@/src/core/fs/fs.service";
import { auroraDataset } from "@/src/core/game/aurora-dataset";
import { useDesktopStore } from "@/src/store/desktop-store";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Document = dynamic(() => import("react-pdf").then((m) => m.Document), {
    ssr: false,
});

const Page = dynamic(() => import("react-pdf").then((m) => m.Page), {
    ssr: false,
});

export function AuroraManuscriptPage() {
    const refreshFs = useDesktopStore((s) => s.refreshFs);
    const state = useDesktopStore.getState();

    const [showModal, setShowModal] = useState<boolean>(false);
    const [numPages, setNumPages] = useState<number>(0);
    const [pageNumber, setPageNumber] = useState<number>(1);
    const [scale, setScale] = useState<number>(0.5);
    const [width, setWidth] = useState<number>(800);
    const [isVerifyUnlocked, setIsVerifyUnlocked] = useState<boolean>(false);
    const [isReady, setIsReady] = useState<boolean>(false);

    const piAuthenticated = useDesktopStore(
        (s) => s.progress.flags["piAuthenticated"],
    );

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

    function changePage(newPage: number) {
        setIsReady(false);
        setPageNumber(newPage);
    }

    useEffect(() => {
        if (
            (pageNumber === numPages && numPages > 0) ||
            state.progress.flags["manuscriptFullyRead"]
        ) {
            setIsVerifyUnlocked(true);
            state.setGameFlag("manuscriptFullyRead");
        }
    }, [pageNumber, numPages, state]);

    useEffect(() => {
        let timeout: NodeJS.Timeout;

        function updateWidth() {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                setWidth(window.innerWidth * 0.6);
            }, 100);
        }

        updateWidth();
        window.addEventListener("resize", updateWidth);
        return () => window.removeEventListener("resize", updateWidth);
    }, []);

    useEffect(() => {
        import("react-pdf").then(({ pdfjs }) => {
            pdfjs.GlobalWorkerOptions.workerSrc = "/pdf/pdf.worker.min.mjs";
        });
    }, []);

    return (
        <div className="bg-background flex h-full flex-col overflow-auto text-(--text-primary)">
            <PICredentialsModal
                open={showModal}
                onCloseAction={() => setShowModal(false)}
            />

            <div className="border-b border-(--border-soft) p-4 font-semibold">
                Aurora – Draft manuscript for Nature
            </div>

            <div className="flex flex-1 flex-col gap-4 p-6">
                <div className="flex items-center justify-between rounded border border-(--border-soft) bg-(--window) p-4 shadow">
                    {piAuthenticated ? (
                        <div className="text-red-500">
                            Status : Submission rejected
                        </div>
                    ) : (
                        <div className="text-green-500">
                            Status : Ready for submission
                        </div>
                    )}

                    <div className="flex gap-3">
                        <button
                            onClick={submit}
                            className="rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                        >
                            Submit
                        </button>

                        {isVerifyUnlocked && (
                            <button
                                onClick={verifyData}
                                className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
                            >
                                Verify Data
                            </button>
                        )}
                    </div>
                </div>

                <div className="flex flex-col items-center overflow-auto pb-5">
                    <div className="flex items-center justify-center gap-4 pb-5">
                        <button
                            disabled={pageNumber <= 1}
                            onClick={() => changePage(pageNumber - 1)}
                            className="rounded bg-gray-600 px-4 py-2 text-white disabled:opacity-40"
                        >
                            Previous
                        </button>

                        <div className="text-sm text-(--text-secondary)">
                            Page {pageNumber} / {numPages}
                        </div>

                        <button
                            disabled={pageNumber >= numPages}
                            onClick={() => changePage(pageNumber + 1)}
                            className="rounded bg-gray-600 px-4 py-2 text-white disabled:opacity-40"
                        >
                            Next
                        </button>
                    </div>
                    <div
                        className={`transition-opacity duration-500 ${
                            isReady ? "opacity-100" : "opacity-0"
                        }`}
                    >
                        <Document
                            file={"/pdf/FakePaper.pdf"}
                            className="border border-(--border-soft) drop-shadow-lg"
                            loading={<CvSkeleton width={width} />}
                            onLoadSuccess={({ numPages }) => {
                                setNumPages(numPages);
                                setIsReady(false);
                            }}
                        >
                            <Page
                                key={pageNumber}
                                pageNumber={pageNumber}
                                scale={scale}
                                loading={<CvSkeleton width={width} />}
                                onLoadSuccess={() => setIsReady(true)}
                                width={width}
                            />
                        </Document>
                    </div>
                </div>
            </div>
        </div>
    );
}
