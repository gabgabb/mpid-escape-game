import { addMessageToConversation } from "@/src/components/apps/SlackApp/logic/MessageFunctions";
import { ChatEvent } from "@/src/core/apps/chatData";
import { notify } from "@/src/core/ui/notifications";
import { useDesktopStore } from "@/src/store/desktop-store";

export function useChatEvents() {
    const startTyping = useDesktopStore((s) => s.startTyping);
    const stopTyping = useDesktopStore((s) => s.stopTyping);
    const setConversations = useDesktopStore((s) => s.setSlackConversations);

    function handleChatEvent(event: ChatEvent) {
        switch (event.type) {
            case "typing:start":
                startTyping(event.conversationId, event.authorId);
                break;

            case "typing:stop":
                stopTyping();
                break;

            case "message:add":
                setConversations((prev) =>
                    addMessageToConversation(
                        prev,
                        event.conversationId,
                        event.message,
                    ),
                );
                notify({
                    title: "Unknown",
                    message: event.message.content,
                    app: "slack",
                });
                break;
        }
    }

    return { handleChatEvent };
}
