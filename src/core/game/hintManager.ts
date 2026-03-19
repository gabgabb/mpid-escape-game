import { playChatSequence } from "@/src/components/apps/SlackApp/hooks/playChatSequence";
import {
    HINT_SEQUENCE_AFTER_INTRO_1,
    HINT_SEQUENCE_AFTER_INTRO_2,
    HINT_SEQUENCE_AFTER_INTRO_3,
    HINT_SEQUENCE_AFTER_INTRO_4,
    HINT_SEQUENCE_AFTER_INTRO_4_5,
    HINT_SEQUENCE_AFTER_INTRO_4_8,
    HINT_SEQUENCE_AFTER_INTRO_5,
} from "@/src/core/apps/chatData";
import { GameEventContext } from "@/src/core/game/game-engine";
import { useDesktopStore } from "@/src/store/desktop-store";

const HINT_FLOW = [
    {
        flag: "safariOpened",
        hintFlag: "hintSafariSent",
        sequence: HINT_SEQUENCE_AFTER_INTRO_1,
        timeout: 180000,
    },
    {
        flag: "labFolderVisited",
        hintFlag: "hintLabfolderSent",
        sequence: HINT_SEQUENCE_AFTER_INTRO_2,
        timeout: 180000,
    },
    {
        flag: "userAuthenticated",
        hintFlag: "hintAuthSent",
        sequence: HINT_SEQUENCE_AFTER_INTRO_3,
        timeout: 180000,
    },
    {
        flag: "auroraDatasetUnlocked",
        hintFlag: "hintDatasetSent",
        sequence: HINT_SEQUENCE_AFTER_INTRO_4,
        timeout: 180000,
    },
    {
        flag: "manuscriptFullyRead",
        hintFlag: "hintManuscriptFullyReadSent",
        sequence: HINT_SEQUENCE_AFTER_INTRO_4_5,
        timeout: 180000,
    },
    {
        flag: "datasetOpened",
        hintFlag: "hintDatasetOpenedSent",
        sequence: HINT_SEQUENCE_AFTER_INTRO_4_8,
        timeout: 180000,
    },
    {
        flag: "terminalUsed",
        hintFlag: "hintHpcCommand",
        sequence: HINT_SEQUENCE_AFTER_INTRO_5,
        timeout: 180000,
    },
];

export function startHintSystem(ctx: GameEventContext) {
    const state = useDesktopStore.getState();

    if (!state.progress.currentStepIndex) {
        state.setCurrentStepIndex(0);
        state.setCurrentStepStartedAt(Date.now());
    }

    setInterval(() => {
        const state = useDesktopStore.getState();

        updateProgress(state);
        checkHints(state, ctx);
    }, 10000);
}

function updateProgress(state: any) {
    const step = HINT_FLOW[state.progress.currentStepIndex];
    if (!step) return;

    if (state.progress.flags[step.flag]) {
        state.setCurrentStepIndex(state.progress.currentStepIndex + 1);
        state.setCurrentStepStartedAt(Date.now());
    }
}

function checkHints(state: any, ctx: GameEventContext) {
    const step = HINT_FLOW[state.progress.currentStepIndex];
    if (!step) return;

    const elapsed = Date.now() - state.progress.currentStepStartedAt;

    if (state.progress.flags[step.flag]) return;
    if (state.progress.flags[step.hintFlag]) return;
    if (elapsed < step.timeout) return;

    playChatSequence({
        steps: step.sequence,
        conversationId: "dm-unknown",
        dispatch: ctx.dispatchChat,
        delay: (ms) => new Promise((r) => setTimeout(r, ms)),
    });

    state.setGameFlag(step.hintFlag);
    console.log("hint sent");
    console.log(step.hintFlag);
}
