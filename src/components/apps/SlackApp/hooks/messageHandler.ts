import { DecisionChoice } from "@/src/core/apps/types";
import {
    sendMessage,
    sendSequence,
    simulateTyping,
} from "@/src/core/game/chat-engine";
import { openEndFile } from "@/src/core/game/endAction";
import {
    DECISION_OUTCOMES,
    EXPECTED_CODE,
    FINAL_MESSAGES,
    HINTS,
} from "@/src/core/game/game-constants";
import { useDesktopStore } from "@/src/store/desktop-store";

export async function handleDecision(choice: DecisionChoice) {
    const store = useDesktopStore.getState();
    const decision = store.slack.slackDecision;

    if (!decision.active || decision.choice) return;

    store.setDecisionChoice(choice);

    sendMessage("Decision: " + choice, "player");
    await simulateTyping("Decision acknowledged. Enter validation code.");
}

async function fakeUnknownReply(messages: string[]) {
    const random = messages[Math.floor(Math.random() * messages.length)];

    await simulateTyping(random, 1000);
}

async function runEndSequence(choice: DecisionChoice) {
    const outcome = DECISION_OUTCOMES[choice];

    await sendSequence(outcome, 1500);
    await sendSequence(FINAL_MESSAGES, 2000);
    await simulateTyping("Generating final report...", 1200);

    setTimeout(() => {
        openEndFile(choice);
    }, 8000);
}

export async function handlePlayerMessage(input: string) {
    const store = useDesktopStore.getState();
    const { slackDecision } = store.slack;

    const normalizedInput = input.trim().toLowerCase();
    sendMessage(input, "player");

    if (!slackDecision.choice) {
        await fakeUnknownReply([
            "I don't have time for this.",
            "Focus on the protocol.",
            "Not now.",
            "We are running out of time.",
            "I'm not ready yet.",
        ]);
        return;
    }

    if (normalizedInput === EXPECTED_CODE) {
        store.setGameFlag("decisionValidated");
        store.setFinishedAt(Date.now());

        const choice = slackDecision.choice;

        await runEndSequence(choice);
        return;
    }

    store.incrementAttempts();

    const hint =
        HINTS[store.slack.slackDecision.attempts] ||
        "You already have everything you need.";

    await simulateTyping("Invalid code.");
    setTimeout(() => simulateTyping(hint), 1200);
}
