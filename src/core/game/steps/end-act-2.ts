import { playChatSequence } from "@/src/components/apps/SlackApp/hooks/playChatSequence";
import { END_ACT_2 } from "@/src/core/apps/chatData";
import { useDesktopStore } from "@/src/store/desktop-store";
import { gameEngine } from "../game-engine";

gameEngine.register({
    id: "end-act-2",

    run(ctx) {
        const state = useDesktopStore.getState();
        if (state.progress.flags["endAct2"]) return;

        const delay = (ms: number): Promise<void> =>
            new Promise((resolve) => setTimeout(resolve, ms));

        setTimeout(() => {
            playChatSequence({
                steps: END_ACT_2,
                conversationId: "dm-unknown",
                dispatch: ctx.dispatchChat,
                delay,
            });

            state.setGameFlag("endAct2");
        }, 4000);
    },
});
