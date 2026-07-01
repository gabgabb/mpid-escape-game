import { playChatSequence } from "@/src/components/apps/SlackApp/hooks/playChatSequence";
import { HINT_IDR_FAILED_1 } from "@/src/core/apps/chatData";
import { useDesktopStore } from "@/src/store/desktop-store";
import { gameEngine } from "../game-engine";

gameEngine.register({
    id: "help-idr-1",

    run() {
        const state = useDesktopStore.getState();
        if (state.progress.flags["helpIDR1"]) return;

        setTimeout(() => {
            playChatSequence({
                steps: HINT_IDR_FAILED_1,
            });

            state.setGameFlag("helpIDR1");
        }, 4000);
    },
});
