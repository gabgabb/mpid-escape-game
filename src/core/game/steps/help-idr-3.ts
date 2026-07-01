import { playChatSequence } from "@/src/components/apps/SlackApp/hooks/playChatSequence";
import { HINT_IDR_FAILED_3 } from "@/src/core/apps/chatData";
import { useDesktopStore } from "@/src/store/desktop-store";
import { gameEngine } from "../game-engine";

gameEngine.register({
    id: "help-idr-3",

    run() {
        const state = useDesktopStore.getState();
        if (state.progress.flags["helpIDR3"]) return;

        setTimeout(() => {
            playChatSequence({
                steps: HINT_IDR_FAILED_3,
            });

            state.setGameFlag("helpIDR3");
        }, 4000);
    },
});
