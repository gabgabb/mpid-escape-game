import { ChatEvent } from "@/src/core/apps/chatData";
import { dispatchChatEvent } from "@/src/hooks/useChatDispatcher";
import { useDesktopStore } from "@/src/store/desktop-store";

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

    trigger(id: string) {
        const step = this.steps.get(id);
        if (!step) return;

        step.run(this.createContext());
    }

    triggerCurrent() {
        const stage = useDesktopStore.getState().progress.stage;

        const step = this.steps.get(stage);
        if (!step) return;

        step.run(this.createContext());
    }

    private createContext(): GameEventContext {
        return {
            dispatchChat: dispatchChatEvent,
        };
    }
}

export const gameEngine = new GameEngine();
