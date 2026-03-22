import {
    IconButton,
    ToolbarButton,
} from "@/src/components/apps/SlackApp/components/Elements";
import { handlePlayerMessage } from "@/src/components/apps/SlackApp/hooks/messageHandler";
import { Conversation } from "@/src/core/apps/chatData";
import { SendHorizontal } from "lucide-react";
import { useState } from "react";

export function InputSlack({
    activeConversation,
}: {
    activeConversation: Conversation;
}) {
    const [value, setValue] = useState<string>("");

    const send = () => {
        if (!value.trim() || activeConversation.id !== "dm-unknown") return;

        handlePlayerMessage(value);
        setValue("");
    };

    return (
        <div className="w-full bg-(--sidebar) p-5 text-(--text-strong)">
            <div className="bg-background/80 relative flex w-2/3 flex-col rounded-xl border border-(--border-control)/30 shadow-sm backdrop-blur-md">
                <textarea
                    id="message"
                    data-testid="slack-input"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            send();
                        }
                    }}
                    rows={1}
                    className="w-full resize-none rounded-t-xl border-b border-(--border-control)/30 bg-transparent p-4 px-3 text-(--text-secondary) outline-none"
                    placeholder={
                        activeConversation.type === "dm"
                            ? `Message ${activeConversation.name}`
                            : `Message #${activeConversation.name}`
                    }
                />
                <button className="bg-background absolute top-1/8 right-4 rounded-md border border-(--border-control) p-1 shadow transition-colors hover:bg-(--button-secondary-bg)">
                    <SendHorizontal
                        className="size-5.5 text-(--text-tertiary)"
                        onClick={send}
                    />
                </button>

                <div className="flex items-center justify-between px-3 py-1 text-(--text-secondary)">
                    <div className="flex gap-2">
                        <ToolbarButton label="Bold">B</ToolbarButton>
                        <ToolbarButton label="Italic">I</ToolbarButton>
                        <ToolbarButton label="Code">{"</>"}</ToolbarButton>
                    </div>

                    <div className="flex gap-2">
                        <IconButton icon="😊" />
                        <IconButton icon="@" />
                        <IconButton icon="📎" />
                    </div>
                </div>
            </div>
        </div>
    );
}
