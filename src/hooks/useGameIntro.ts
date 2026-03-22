import { gameEngine } from "@/src/core/game/game-engine";
import "@/src/core/game/register-steps";
import { useDesktopStore } from "@/src/store/desktop-store";
import { useEffect, useRef } from "react";

export function useGameIntro() {
    const started = useRef(false);
    const setStartTimer = useDesktopStore((s) => s.setStartedAt);

    useEffect(() => {
        if (started.current) return;

        started.current = true;

        setStartTimer(Date.now());

        gameEngine.trigger("intro");
    }, []);
}
