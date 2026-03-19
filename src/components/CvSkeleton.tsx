export const CvSkeleton = ({ width = 800 }: { width: number }) => {
    const realWidth = width * 0.5;

    return (
        <div
            style={{ width: realWidth }}
            className="relative mx-auto overflow-hidden rounded-lg border border-(--border-soft) bg-(--window) shadow"
        >
            <div className="absolute inset-0 animate-pulse bg-linear-to-br from-transparent via-white/10 to-transparent dark:via-white/5" />

            <div style={{ height: realWidth * 1.29 }}>
                <div className="flex flex-col gap-3 p-6">
                    <div className="h-6 w-2/3 rounded bg-(--text-secondary)/20" />
                    <div className="h-4 w-full rounded bg-(--text-secondary)/20" />
                    <div className="h-4 w-5/6 rounded bg-(--text-secondary)/20" />
                    <div className="h-4 w-4/6 rounded bg-(--text-secondary)/20" />
                    <div className="mt-6 h-40 w-full rounded bg-(--text-secondary)/10" />
                </div>
            </div>
        </div>
    );
};
