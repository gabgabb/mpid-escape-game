import { ChatEvent } from "@/src/core/apps/chatData";
import { useDesktopStore } from "@/src/store/desktop-store";

export type GameStage = "intro" | "puzzle1" | "puzzle2" | "ending";

export type GameEventContext = {
    dispatchChat: (event: ChatEvent) => void;
};

export type GameStep = {
    id: string;
    run: (ctx: GameEventContext) => void;
};

export class GameEngine {
    private steps = new Map<string, GameStep>();

    register(step: GameStep) {
        this.steps.set(step.id, step);
    }

    trigger(id: string, ctx: GameEventContext) {
        const step = this.steps.get(id);
        if (!step) return;

        step.run(ctx);
    }

    triggerCurrent(ctx: GameEventContext) {
        const stage = useDesktopStore.getState().progress.stage;

        const step = this.steps.get(stage);
        if (!step) return;

        step.run(ctx);
    }
}

export const gameEngine = new GameEngine();
