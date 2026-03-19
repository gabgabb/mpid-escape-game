import { playChatSequence } from "@/src/components/apps/SlackApp/hooks/playChatSequence";
import { COMMAND_LINE } from "@/src/core/apps/chatData";
import { useDesktopStore } from "@/src/store/desktop-store";
import { gameEngine } from "../game-engine";

gameEngine.register({
    id: "command-login",

    run(ctx) {
        const state = useDesktopStore.getState();
        if (state.progress.flags["commandLineSent"]) return;

        const delay = (ms: number): Promise<void> =>
            new Promise((resolve) => setTimeout(resolve, ms));

        setTimeout(() => {
            playChatSequence({
                steps: COMMAND_LINE,
                conversationId: "dm-unknown",
                dispatch: ctx.dispatchChat,
                delay,
            });

            state.setGameFlag("commandLineSent");
        }, 4000);
    },
});
