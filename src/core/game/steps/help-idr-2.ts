import { playChatSequence } from "@/src/components/apps/SlackApp/hooks/playChatSequence";
import { HINT_IDR_FAILED_2 } from "@/src/core/apps/chatData";
import { useDesktopStore } from "@/src/store/desktop-store";
import { gameEngine } from "../game-engine";

gameEngine.register({
    id: "help-idr-2",

    run() {
        const state = useDesktopStore.getState();
        if (state.progress.flags["helpIDR2"]) return;

        setTimeout(() => {
            playChatSequence({
                steps: HINT_IDR_FAILED_2,
            });

            state.setGameFlag("helpIDR2");
        }, 4000);
    },
});
