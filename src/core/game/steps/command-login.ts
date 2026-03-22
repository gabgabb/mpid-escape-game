import { playChatSequence } from "@/src/components/apps/SlackApp/hooks/playChatSequence";
import { COMMAND_LINE } from "@/src/core/apps/chatData";
import { useDesktopStore } from "@/src/store/desktop-store";
import { gameEngine } from "../game-engine";

gameEngine.register({
    id: "command-login",

    run() {
        const state = useDesktopStore.getState();
        if (state.progress.flags["commandLineSent"]) return;

        setTimeout(() => {
            playChatSequence({
                steps: COMMAND_LINE,
            });

            state.setGameFlag("commandLineSent");
        }, 4000);
    },
});
