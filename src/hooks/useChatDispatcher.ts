import { addMessageToConversation } from "@/src/components/apps/SlackApp/logic/MessageFunctions";
import { ChatEvent } from "@/src/core/apps/chatData";
import { notify } from "@/src/core/ui/notifications";
import { useDesktopStore } from "@/src/store/desktop-store";

export function dispatchChatEvent(event: ChatEvent) {
    const store = useDesktopStore.getState();

    switch (event.type) {
        case "typing:start":
            store.startTyping(event.conversationId, event.authorId);
            break;

        case "typing:stop":
            store.stopTyping();
            break;

        case "message:add":
            store.setSlackConversations((prev) =>
                addMessageToConversation(
                    prev,
                    event.conversationId,
                    event.message,
                ),
            );
            if (event.message.authorId !== "player") {
                notify({
                    title: "Unknown",
                    message: event.message.content,
                    app: "slack",
                    conversationId: event.conversationId,
                });
            }
            break;
    }
}
