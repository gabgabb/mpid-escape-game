import { playChatSequence } from "@/src/components/apps/SlackApp/hooks/playChatSequence";
import { END_ACT_2 } from "@/src/core/apps/chatData";
import { useDesktopStore } from "@/src/store/desktop-store";
import { gameEngine } from "../game-engine";

gameEngine.register({
    id: "end-act-2",

    run() {
        const state = useDesktopStore.getState();
        if (state.progress.flags["endAct2"]) return;

        setTimeout(() => {
            playChatSequence({
                steps: END_ACT_2,
            });

            state.setGameFlag("endAct2");
        }, 4000);
    },
});
