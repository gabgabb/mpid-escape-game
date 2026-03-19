import { markConversationAsRead } from "@/src/components/apps/SlackApp/logic/MessageFunctions";
import { useDesktopStore } from "@/src/store/desktop-store";
import { useEffect, useRef, useState } from "react";

export function useActiveConversation() {
    const conversations = useDesktopStore((s) => s.slack?.conversations) ?? [];
    const setConversations = useDesktopStore((s) => s.setSlackConversations);

    const activeConversationId = useDesktopStore(
        (s) => s.slack?.activeConversationId,
    );

    const setActiveConversation = useDesktopStore(
        (s) => s.setActiveConversation,
    );

    const [authConversation, setAuthConversation] = useState<string | null>(
        null,
    );

    const activeConversationIdRef = useRef(activeConversationId);

    const activeConversation =
        conversations.find((c) => c.id === activeConversationId) ??
        conversations[0];

    function selectConversation(id: string) {
        const conversation = conversations.find((c) => c.id === id);

        if (!conversation) return;

        if (!conversation.unlocked) {
            setAuthConversation(id);
            return;
        }

        setActiveConversation(id);
    }

    useEffect(() => {
        activeConversationIdRef.current = activeConversationId;

        if (activeConversation?.unreadCount > 0) {
            setConversations((prev) =>
                prev.map((c) =>
                    c.id === activeConversation.id
                        ? markConversationAsRead(c)
                        : c,
                ),
            );
        }
    }, [
        activeConversation?.id,
        activeConversation?.unreadCount,
        activeConversationId,
        setConversations,
    ]);

    return {
        conversations,
        activeConversation,
        activeConversationId,
        selectConversation,
        authConversation,
        setAuthConversation,
    };
}
