import { playChatSequence } from "@/src/components/apps/SlackApp/hooks/playChatSequence";
import { END_ACT_3 } from "@/src/core/apps/chatData";
import { useDesktopStore } from "@/src/store/desktop-store";
import { gameEngine } from "../game-engine";

gameEngine.register({
    id: "end-act-3",

    run() {
        const state = useDesktopStore.getState();
        if (state.progress.flags["endAct3"]) return;

        setTimeout(() => {
            playChatSequence({
                steps: END_ACT_3,
            });

            state.setDecisionMode(true);
            state.setGameFlag("endAct3");
        }, 8000);
    },
});
