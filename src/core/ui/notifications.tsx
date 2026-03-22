import { APP_ICONS } from "@/src/core/apps/icon-map";
import { audioManager } from "@/src/core/ui/audio-manager";
import { useDesktopStore } from "@/src/store/desktop-store";
import Image from "next/image";
import { toast } from "react-toastify";

type Notification = {
    title: string;
    message: string;
    app?: string;
    conversationId?: string;
};

export function notify({ title, message, app, conversationId }: Notification) {
    const { openApp, setActiveConversation } = useDesktopStore.getState();

    const icon = app ? APP_ICONS[app] : null;

    audioManager.playSfx("/sounds/mac_os_breeze.mp3");

    toast(
        <div className="flex h-14 items-center justify-center gap-3">
            {icon && (
                <div className="relative h-9 w-9 shrink-0">
                    {typeof icon === "string" ? (
                        <Image
                            src={icon}
                            alt={`${app} icon`}
                            fill
                            width={36}
                            height={36}
                            className="object-contain"
                        />
                    ) : (
                        <div className="h-9 w-9">{icon}</div>
                    )}
                </div>
            )}

            <div className="flex flex-col leading-tight">
                <span className="toast-title">{title}</span>
                <span className="toast-message line-clamp-2 h-fit">
                    {message}
                </span>
            </div>
        </div>,
        {
            containerId: "desktop",
            onClick: () => {
                if (app) openApp(app as any);

                if (conversationId) {
                    setActiveConversation(conversationId);
                }
            },
        },
    );
}
