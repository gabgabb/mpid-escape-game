import { simulateTyping } from "@/src/core/game/chat-engine";

export async function playChatSequence({
    steps,
}: {
    steps: {
        authorId: string;
        content: string;
        typing: number;
        delay: number;
    }[];
}) {
    for (const step of steps) {
        await simulateTyping(step.content, step.typing ?? 800);

        if (step.delay) {
            await new Promise((r) => setTimeout(r, step.delay));
        }
    }
}
