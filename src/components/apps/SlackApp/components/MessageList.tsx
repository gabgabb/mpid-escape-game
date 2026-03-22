import { MessageRow } from "@/src/components/apps/SlackApp/components/MessageRow";
import { handleDecision } from "@/src/components/apps/SlackApp/hooks/messageHandler";
import { diffMinutes } from "@/src/components/apps/SlackApp/hooks/useDiffMinutes";
import {
    DaySeparator,
    TypingRow,
} from "@/src/components/apps/SlackApp/logic/MessageFunctions";
import { Conversation } from "@/src/core/apps/chatData";
import { useDesktopStore } from "@/src/store/desktop-store";
import { useEffect, useRef } from "react";

export function MessageList({ conversation }: { conversation: Conversation }) {
    const typing = useDesktopStore((s) => s.slack?.typing);
    const decision = useDesktopStore((s) => s.slack.slackDecision);
    const hasEndAct3Trigger = conversation.messages.some(
        (msg) =>
            msg.authorId === "unknown" &&
            msg.content === "Three options remain.",
    );
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        el.scrollTo({
            top: el.scrollHeight,
            behavior: "smooth",
        });
    }, [conversation.messages.length]);

    return (
        <div
            ref={containerRef}
            data-testid="slack-message-list"
            className="flex grow flex-col overflow-y-auto bg-(--sidebar) px-6 py-2 text-sm text-(--text-strong)"
        >
            {conversation.messages.map((msg, index) => {
                const prev = conversation.messages[index - 1];
                const showDaySeparator = !prev || prev.date !== msg.date;
                const isSameAuthor = prev && prev.authorId === msg.authorId;
                const isSameDay = prev && prev.date === msg.date;

                const isDM = conversation.type === "dm";
                const timeGap = diffMinutes(prev?.timestamp, msg.timestamp);

                const breakGroup =
                    isDM && (timeGap > 1 || !isSameAuthor) && index !== 0;

                const marginTop =
                    !prev || !isSameDay
                        ? "mt-4"
                        : breakGroup
                          ? "mt-4"
                          : isSameAuthor
                            ? "mt-0.5"
                            : "mt-3";

                return (
                    <div data-testid={`slack-message-${msg.id}`} key={msg.id}>
                        {showDaySeparator && <DaySeparator date={msg.date} />}
                        <div className={marginTop}>
                            {breakGroup && (
                                <div className="my-3 border-t border-(--border-soft)" />
                            )}

                            <MessageRow
                                msg={msg}
                                showAvatar={
                                    !isSameAuthor || !isSameDay || breakGroup
                                }
                            />
                        </div>
                    </div>
                );
            })}

            {typing && typing.conversationId === conversation.id && (
                <TypingRow authorId={typing.authorId} showAvatar />
            )}

            {hasEndAct3Trigger &&
                decision.active &&
                !decision.choice &&
                conversation.id === "dm-unknown" && (
                    <div className="ml-5 flex gap-2 px-6 py-3">
                        {(["Continue", "Terminate", "Redesign"] as const).map(
                            (choice) => (
                                <button
                                    key={choice}
                                    onClick={() => handleDecision(choice)}
                                    className="rounded-full border border-(--border-control) bg-(--window) px-4 py-2 text-sm hover:bg-green-500/10"
                                >
                                    {choice}
                                </button>
                            ),
                        )}
                    </div>
                )}
        </div>
    );
}
