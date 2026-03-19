import { MessageRow } from "@/src/components/apps/SlackApp/components/MessageRow";
import {
    DaySeparator,
    TypingRow,
} from "@/src/components/apps/SlackApp/logic/MessageFunctions";
import { Conversation } from "@/src/core/apps/chatData";
import { useDesktopStore } from "@/src/store/desktop-store";

export function MessageList({ conversation }: { conversation: Conversation }) {
    const typing = useDesktopStore((s) => s.slack?.typing);

    return (
        <div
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

                const breakGroup = isDM && timeGap > 1;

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
        </div>
    );
}

function diffMinutes(t1?: string, t2?: string) {
    if (!t1 || !t2) return 0;

    if (t1 === "now" || t2 === "now") return 0;

    const [h1, m1] = t1.split(":").map(Number);
    const [h2, m2] = t2.split(":").map(Number);

    if (
        Number.isNaN(h1) ||
        Number.isNaN(m1) ||
        Number.isNaN(h2) ||
        Number.isNaN(m2)
    ) {
        return 0;
    }

    const minutes1 = h1 * 60 + m1;
    const minutes2 = h2 * 60 + m2;

    return Math.abs(minutes2 - minutes1);
}
