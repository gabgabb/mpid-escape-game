"use client";

import { CvSkeleton } from "@/src/components/CvSkeleton";
import React, { useEffect, useMemo, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf/pdf.worker.min.mjs";

export const PdfViewer = React.memo(function PdfViewer({
    fileName,
}: {
    fileName: string;
}) {
    const [numPages, setNumPages] = useState(0);
    const [scale, setScale] = useState(0.6);
    const [width, setWidth] = useState(800);

    useEffect(() => {
        function updateWidth() {
            setWidth(window.innerWidth * 0.6);
        }
        updateWidth();
        window.addEventListener("resize", updateWidth);
        return () => window.removeEventListener("resize", updateWidth);
    }, []);

    const fileUrl = useMemo(() => {
        return `/pdf/${fileName}`;
    }, [fileName]);

    return (
        <div
            data-testid="pdf-preview"
            className="bg-background h-full w-full overflow-auto p-4"
        >
            <div className="mb-4 flex justify-center">
                <a
                    href={fileUrl}
                    download={fileName}
                    className="rounded-lg border border-(--border-soft) bg-(--button-secondary-bg) px-4 py-2 text-sm font-medium text-(--button-secondary-text) shadow-sm transition-all hover:bg-(--button-secondary-hover) active:bg-(--button-secondary-active)"
                >
                    Télécharger le PDF
                </a>
            </div>
            <Document
                file={fileUrl}
                loading={<CvSkeleton width={width} />}
                onLoadSuccess={({ numPages }) => setNumPages(numPages)}
                className={"flex flex-col gap-4"}
            >
                {Array.from({ length: numPages }, (_, i) => (
                    <Page
                        key={i}
                        pageNumber={i + 1}
                        scale={scale}
                        width={width}
                        className="mx-auto mb-4 justify-center overflow-hidden rounded-lg border border-(--border-control) bg-white object-contain shadow-lg"
                    />
                ))}
            </Document>
        </div>
    );
});
