import { useDesktopStore } from "@/src/store/desktop-store";
import { toast } from "react-toastify";

export function fakeDownload(onFinish: () => void) {
    const state = useDesktopStore.getState();

    if (!state.progress.flags["auroraDatasetUnlocked"]) {
        const id = toast.loading("Downloading aurora_dataset.zip...", {
            position: "top-left",
            containerId: "safari",
        });

        setTimeout(() => {
            toast.update(id, {
                render: "Extracting dataset...",
                isLoading: true,
                containerId: "safari",
            });
        }, 1200);

        setTimeout(() => {
            toast.update(id, {
                render: "Dataset ready — check the Finder",
                type: "success",
                isLoading: false,
                autoClose: 3000,
                containerId: "safari",
            });

            onFinish();
        }, 2500);
    } else {
        toast.info("Dataset already downloaded.", {
            position: "top-left",
            containerId: "safari",
            toastId: "aurora-dataset-already-downloaded",
            autoClose: 2000,
        });
    }
}
