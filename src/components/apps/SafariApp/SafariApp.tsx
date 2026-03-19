import { useSafariState } from "@/src/components/apps/SafariApp/safari.state";
import { SafariContent } from "@/src/components/apps/SafariApp/SafariContent";
import { SafariToolbar } from "@/src/components/apps/SafariApp/SafariToolBar";
import { ToastContainer } from "react-toastify";

export function SafariApp() {
    const safari = useSafariState();

    return (
        <>
            <div className="flex h-full flex-col">
                <SafariToolbar safari={safari} />
                <SafariContent safari={safari} />
            </div>
            <ToastContainer
                containerId="safari"
                position="top-left"
                theme="dark"
                autoClose={3000}
                className="h-10"
                pauseOnHover={false}
                pauseOnFocusLoss={false}
                style={{ top: "100px" }}
            />
        </>
    );
}
