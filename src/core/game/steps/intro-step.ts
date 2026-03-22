import { playChatSequence } from "@/src/components/apps/SlackApp/hooks/playChatSequence";
import { INTRO_SEQUENCE } from "@/src/core/apps/chatData";
import { startHintSystem } from "@/src/core/game/hintManager";
import { useDesktopStore } from "@/src/store/desktop-store";
import { gameEngine } from "../game-engine";

gameEngine.register({
    id: "intro",

    run(ctx) {
        const { progress, markSlackIntroPlayed } = useDesktopStore.getState();

        if (progress.slackIntroPlayed) return;

        setTimeout(() => {
            playChatSequence({
                steps: INTRO_SEQUENCE,
            });

            markSlackIntroPlayed();

            startHintSystem(ctx);
        }, 8000);
    },
});
