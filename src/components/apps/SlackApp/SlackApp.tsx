import { ChatHeader } from "@/src/components/apps/SlackApp/components/ChatHeader";
import { COCredentialsModal } from "@/src/components/apps/SlackApp/components/COCredentialsModal";
import { InputSlack } from "@/src/components/apps/SlackApp/components/InputSlack";
import { MessageList } from "@/src/components/apps/SlackApp/components/MessageList";
import { Sidebar } from "@/src/components/apps/SlackApp/components/Sidebar";
import { useActiveConversation } from "@/src/components/apps/SlackApp/hooks/useActiveConversation";

export function SlackApp() {
    const {
        conversations,
        activeConversation,
        activeConversationId,
        selectConversation,
        authConversation,
        setAuthConversation,
    } = useActiveConversation();

    return (
        <div
            data-testid="slack-app"
            className="flex h-full w-full bg-(--sidebar)"
        >
            <Sidebar
                conversations={conversations}
                handleSelectConversation={selectConversation}
                activeConversationId={activeConversationId}
            />

            <main className="flex h-full w-full flex-col">
                <ChatHeader activeConversation={activeConversation} />
                <MessageList conversation={activeConversation} />
                <InputSlack activeConversation={activeConversation} />
            </main>
            <COCredentialsModal
                open={!!authConversation}
                conversationId={authConversation}
                selectConversation={selectConversation}
                onCloseAction={() => setAuthConversation(null)}
            />
        </div>
    );
}
