import { toast } from "react-toastify";

export function fakeDownload(onFinish: () => void) {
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
}
