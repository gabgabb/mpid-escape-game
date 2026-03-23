import { playChatSequence } from "@/src/components/apps/SlackApp/hooks/playChatSequence";
import { END_ACT_1 } from "@/src/core/apps/chatData";
import { useDesktopStore } from "@/src/store/desktop-store";
import { gameEngine } from "../game-engine";

gameEngine.register({
    id: "end-act-1",

    run() {
        const state = useDesktopStore.getState();
        if (state.progress.flags["endAct1"]) return;

        setTimeout(() => {
            playChatSequence({
                steps: END_ACT_1,
            });
        }, 13000);

        state.setGameFlag("endAct1");
    },
});
