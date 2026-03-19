import { gameEngine } from "@/src/core/game/game-engine";
import "@/src/core/game/register-steps";
import { useEffect, useRef } from "react";

export function useGameIntro() {
    const started = useRef(false);

    useEffect(() => {
        if (started.current) return;

        started.current = true;

        gameEngine.trigger("intro");
    }, []);
}
