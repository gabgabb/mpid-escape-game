import { getNowTime } from "@/src/helpers/getNowTime.helpers";
import { dispatchChatEvent } from "@/src/hooks/useChatDispatcher";

export function sendMessage(
    content: string,
    authorId: "player" | "unknown" = "unknown",
) {
    dispatchChatEvent({
        type: "message:add",
        conversationId: "dm-unknown",
        message: {
            id: crypto.randomUUID(),
            authorId,
            content,
            timestamp: getNowTime(),
            date: new Date().toISOString().split("T")[0],
        },
    });
}

export async function simulateTyping(content: string, delay = 1000) {
    const newDelay = delay + Math.random() * 400;
    return new Promise<void>((resolve) => {
        dispatchChatEvent({
            type: "typing:start",
            conversationId: "dm-unknown",
            authorId: "unknown",
        });

        setTimeout(() => {
            dispatchChatEvent({
                type: "typing:stop",
                conversationId: "dm-unknown",
                authorId: "unknown",
            });

            sendMessage(content);
            resolve();
        }, newDelay);
    });
}

export async function sendSequence(messages: string[], delay: number) {
    const newDelay = delay + Math.random() * 600;

    for (const msg of messages) {
        await new Promise<void>((resolve) => {
            dispatchChatEvent({
                type: "typing:start",
                conversationId: "dm-unknown",
                authorId: "unknown",
            });

            setTimeout(() => {
                dispatchChatEvent({
                    type: "typing:stop",
                    conversationId: "dm-unknown",
                    authorId: "unknown",
                });

                sendMessage(msg);
                resolve();
            }, newDelay);
        });
    }
}
