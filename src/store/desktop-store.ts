import { SafariLocation } from "@/src/components/apps/SafariApp/safari.state";
import { markConversationAsRead } from "@/src/components/apps/SlackApp/logic/MessageFunctions";
import { Conversation, CONVERSATIONS } from "@/src/core/apps/chatData";
import { APP_REGISTRY } from "@/src/core/apps/registry";
import {
    AppId,
    DecisionChoice,
    DesktopSnapshot,
    Panel,
    TerminalLine,
    Wallpaper,
    WindowInstance,
} from "@/src/core/apps/types";
import { FS, restoreGameData } from "@/src/core/fs/fs.service";
import { audioManager } from "@/src/core/ui/audio-manager";
import { AccentColor } from "@/src/core/ui/ui-constants";
import { bringToFront, updateWindow } from "@/src/helpers/desktop.helpers";
import { loadSnapshot, saveSnapshot } from "@/src/store/persist";
import { persistDesktop } from "@/src/store/persist-desktop";
import { create } from "zustand";

const randId = () => crypto.randomUUID();

const DEFAULT_STATE: DesktopSnapshot = {
    windows: [],
    activeWindowId: null,
    topZ: 10,
    notes: { content: "", readOnly: false },
    terminal: { lines: [] },
    settings: {
        theme: "system",
        accentColor: "blue",
        wallpaper: {
            id: "default",
            label: "Default Wallpaper",
            category: "dynamic",
            variants: {
                light: {
                    type: "image",
                    src: "/wallpapers/dynamic/big-sur-color-light.webp",
                },
                dark: {
                    type: "image",
                    src: "/wallpapers/dynamic/big-sur-color-dark.webp",
                },
            },
            media: {
                type: "image",
                src: "/wallpapers/dynamic/big-sur-color-light.webp",
            },
        },
    },
    audio: {
        masterVolume: 1,
        muted: false,
        appVolumes: {},
    },
    ui: {
        activePanel: null,
    },
    progress: {
        startedAt: null,
        finishedAt: null,
        slackIntroPlayed: false,
        flags: {} as Record<string, boolean>,
        currentStepIndex: 0,
        currentStepStartedAt: 0,
        qcmScore: 0,
    },
    labFolderAuth: false,
    isPIAuthenticated: false,
    safariHistory: [{ kind: "home" }],
    safariIndex: 0,
    slack: {
        conversations: CONVERSATIONS,
        typing: null,
        activeConversationId: "general",
        slackDecision: {
            active: false,
            choice: null,
            attempts: 0,
        },
    },
};

export type DesktopState = DesktopSnapshot & {
    hydrated: boolean;
    isLocked: boolean;
    cwd: string[];

    hydrate: () => void;
    reset: () => void;

    openApp: (appId: AppId) => void;
    closeWindow: (windowId: string) => void;
    focusWindow: (windowId: string) => void;

    setWindowRect: (
        windowId: string,
        rect: { x: number; y: number; width: number; height: number },
    ) => void;
    setWindowTitle: (windowId: string, title: string) => void;
    minimizeWindow: (windowId: string) => void;
    toggleFullscreen: (windowId: string) => void;

    lock: () => void;
    lockConfig?: {
        passwordLength: number;
    };
    unlock: () => void;
    refreshSession: () => Promise<void>;

    setNotes: (content: string) => void;
    setReadOnlyNotes: (readonly: boolean) => void;
    setTerminal: (lines: TerminalLine[]) => void;

    refreshFs: () => void;
    activeFile?: {
        name: string;
        path: string[];
    };

    setActiveFile(file: DesktopState["activeFile"]): void;

    setWallpaper: (wallpaper: Wallpaper) => void;
    setTheme: (theme: "dark" | "light" | "system") => void;
    setAccentColor: (color: AccentColor) => void;

    setMasterVolume: (v: number) => void;
    toggleMute: () => void;
    setAppVolume: (appId: AppId, v: number) => void;

    togglePanel: (panel: "audio" | "wifi" | "appearance" | null) => void;

    setStartedAt: (startedAt: number) => void;
    setFinishedAt: (finishedAt: number) => void;
    markSlackIntroPlayed: () => void;
    setGameFlag: (flag: string) => void;
    setCurrentStepIndex: (i: number) => void;
    setCurrentStepStartedAt: (t: number) => void;
    setQcmScore: (score: number) => void;

    setSafariHistory: (history: SafariLocation[], index: number) => void;

    loginLabFolder: () => void;
    logoutLabFolder: () => void;
    setPIAuthenticated: () => void;

    setSlackConversations: (
        updater: (prev: Conversation[]) => Conversation[],
    ) => void;
    setActiveConversation: (id: string) => void;
    unlockConversation: (conversationId: string) => void;
    setDecisionMode: (active: boolean) => void;
    setDecisionChoice: (choice: DecisionChoice) => void;
    incrementAttempts: () => void;

    startTyping: (conversationId: string, authorId: string) => void;
    stopTyping: () => void;
};

export const useDesktopStore = create<DesktopState>((set, get) => ({
    ...DEFAULT_STATE,
    isLocked: true,
    hydrated: false,
    cwd: FS.getCwd(),

    hydrate: async () => {
        let unlocked = false;
        const [snap, lockConfig] = await Promise.all([
            loadSnapshot(),
            fetch("/api/lock-config").then((r) => r.json()),
            fetch("/api/session", { credentials: "same-origin" })
                .then(async (r) => {
                    const data = await r.json();
                    unlocked = !!data.unlocked;
                })
                .catch(() => null),
        ]);

        set({
            ...DEFAULT_STATE,
            ...snap,
            lockConfig,
            isLocked: !unlocked,
            cwd: FS.getCwd(),
            hydrated: true,
        });
        restoreGameData();

        if (snap?.activeFile) {
            get().openApp("preview");
        }
    },

    openApp(appId) {
        const { windows, topZ } = get();
        const appDef = APP_REGISTRY[appId];

        if (appId === "safari") {
            const state = get();
            if (!state.progress.flags["safariOpened"]) {
                state.setGameFlag("safariOpened");
            }
        }

        const existing = windows.find((w) => w.appId === appId);
        if (existing) {
            set((s) => ({
                ...bringToFront(
                    updateWindow(s.windows, existing.windowId, {
                        isMinimized: false,
                    }),
                    s.topZ,
                    existing.windowId,
                ),
            }));
            persistDesktop(get);
            return;
        }

        const win: WindowInstance = {
            windowId: randId(),
            appId,
            title: appDef.title,
            x: 120,
            y: 80,
            width: appDef.window.defaultSize.w,
            height: appDef.window.defaultSize.h,
            isMinimized: false,
            isFullscreen: false,
            zIndex: topZ + 1,
        };

        set({
            windows: [...windows, win],
            activeWindowId: win.windowId,
            topZ: topZ + 1,
        });

        persistDesktop(get);
    },

    closeWindow(windowId) {
        set((s) => {
            const win = s.windows.find((w) => w.windowId === windowId);

            return {
                windows: s.windows.filter((w) => w.windowId !== windowId),
                activeWindowId:
                    s.activeWindowId === windowId ? null : s.activeWindowId,
                activeFile: win?.appId === "preview" ? undefined : s.activeFile,
            };
        });
        persistDesktop(get);
    },

    focusWindow(windowId) {
        set((s) => ({
            ...bringToFront(s.windows, s.topZ, windowId),
            ui: DEFAULT_STATE.ui,
        }));
        persistDesktop(get);
    },

    setWindowRect(windowId, rect) {
        set((s) => ({
            windows: updateWindow(s.windows, windowId, rect),
        }));
        persistDesktop(get);
    },

    setWindowTitle(windowId: string, title: string) {
        set((s) => ({
            windows: updateWindow(s.windows, windowId, { title }),
        }));
        persistDesktop(get);
    },

    reset: async () => {
        await fetch("/api/lock", {
            method: "POST",
            credentials: "same-origin",
        });

        saveSnapshot(DEFAULT_STATE);

        set({
            ...DEFAULT_STATE,
            hydrated: true,
            isLocked: true,
            cwd: FS.getCwd(),
        });
    },

    minimizeWindow(windowId) {
        set((s) => ({
            windows: updateWindow(s.windows, windowId, {
                isMinimized: !s.windows.find((w) => w.windowId === windowId)
                    ?.isMinimized,
            }),
        }));
        persistDesktop(get);
    },

    toggleFullscreen(windowId) {
        const w = get().windows.find((w) => w.windowId === windowId);
        if (!w) return;

        if (!w.isFullscreen) {
            set((s) => ({
                windows: updateWindow(s.windows, windowId, {
                    isFullscreen: true,
                    restoreRect: {
                        x: w.x,
                        y: w.y,
                        width: w.width,
                        height: w.height,
                    },
                    x: 0,
                    y: 0,
                    width: window.innerWidth,
                    height: window.innerHeight,
                }),
            }));
        } else if (w.restoreRect) {
            set((s) => ({
                windows: updateWindow(s.windows, windowId, {
                    isFullscreen: false,
                    ...w.restoreRect,
                    restoreRect: undefined,
                }),
            }));
        }

        persistDesktop(get);
    },

    setNotes(content) {
        set((s) => ({ notes: { ...s.notes, content } }));
        persistDesktop(get);
    },

    setReadOnlyNotes: (readOnly: boolean) => {
        set((state) => ({
            notes: {
                ...state.notes,
                readOnly,
            },
        }));
        persistDesktop(get);
    },

    setTerminal(lines) {
        set({ terminal: { lines } });
        persistDesktop(get);
    },

    refreshFs: () => set({ cwd: FS.getCwd() }),

    setActiveFile(file) {
        set({ activeFile: file });
        persistDesktop(get);
    },

    setWallpaper: (wallpaper) => {
        set({ settings: { ...get().settings, wallpaper } });
        persistDesktop(get);
    },

    setTheme: (theme: "light" | "dark" | "system") => {
        set((state) => ({
            settings: { ...state.settings, theme },
        }));
        persistDesktop(get);
    },

    setAccentColor: (accentColor: AccentColor) => {
        set((state) => ({
            settings: {
                ...state.settings,
                accentColor,
            },
        }));
        persistDesktop(get);
    },

    lock: () => {
        set({ isLocked: true });
    },

    unlock: () => {
        set({ isLocked: false });
    },

    refreshSession: async () => {
        try {
            const res = await fetch("/api/session", {
                cache: "no-store",
                credentials: "same-origin",
            });
            const data = await res.json();

            set({
                isLocked: !data.unlocked,
            });
        } catch {
            set({ isLocked: true });
        }
    },

    setMasterVolume: (v) => {
        set((s) => {
            audioManager.setMasterVolume(v);
            return {
                audio: { ...s.audio, masterVolume: v },
            };
        });

        persistDesktop(get);
    },

    toggleMute: () => {
        set((s) => {
            const muted = !s.audio.muted;

            audioManager.muteAll(muted);

            return {
                audio: { ...s.audio, muted },
            };
        });

        persistDesktop(get);
    },

    setAppVolume: (appId, v) => {
        set((s) => ({
            audio: {
                ...s.audio,
                appVolumes: { ...s.audio.appVolumes, [appId]: v },
            },
        }));
        persistDesktop(get);
    },

    togglePanel: (panel: Panel) =>
        set((state) => ({
            ui: {
                activePanel: state.ui.activePanel === panel ? null : panel,
            },
        })),

    setStartedAt: (startedAt) => {
        set((s) => ({
            progress: {
                ...s.progress,
                startedAt: startedAt,
            },
        }));
        persistDesktop(get);
    },

    setFinishedAt: (finishedAt) => {
        set((s) => ({
            progress: {
                ...s.progress,
                finishedAt: finishedAt,
            },
        }));
        persistDesktop(get);
    },

    markSlackIntroPlayed: () => {
        set((state) => ({
            progress: {
                ...state.progress,
                slackIntroPlayed: true,
            },
        }));
        persistDesktop(get);
    },

    setGameFlag: (flag) => {
        set((s) => ({
            progress: {
                ...s.progress,
                flags: {
                    ...s.progress.flags,
                    [flag]: true,
                },
            },
        }));
        persistDesktop(get);
    },

    setCurrentStepIndex: (i: number) => {
        set((s) => ({
            progress: {
                ...s.progress,
                currentStepIndex: i,
            },
        }));
    },

    setCurrentStepStartedAt: (t: number) => {
        set((s) => ({
            progress: {
                ...s.progress,
                currentStepStartedAt: t,
            },
        }));
        persistDesktop(get);
    },

    setQcmScore: (score: number) => {
        set((s) => ({
            progress: {
                ...s.progress,
                qcmScore: score,
            },
        }));
    },

    loginLabFolder: () => {
        set({ labFolderAuth: true });
        persistDesktop(get);
    },

    logoutLabFolder: () => {
        set({ labFolderAuth: false });
        persistDesktop(get);
    },

    setPIAuthenticated: () =>
        set((state) => ({
            progress: {
                ...state.progress,
                flags: {
                    ...state.progress.flags,
                    piAuthenticated: true,
                },
            },
        })),

    setSafariHistory: (history, index) => {
        set({
            safariHistory: history,
            safariIndex: index,
        });
        persistDesktop(get);
    },

    setSlackConversations: (
        updater: (prev: Conversation[]) => Conversation[],
    ) => {
        set((state) => ({
            slack: {
                ...state.slack,
                conversations: updater(state.slack!.conversations),
            },
        }));
        persistDesktop(get);
    },

    setActiveConversation: (id) => {
        set((state) => ({
            slack: {
                ...state.slack!,
                activeConversationId: id,
                conversations: state.slack!.conversations.map((c) =>
                    c.id === id ? markConversationAsRead(c) : c,
                ),
            },
        }));

        persistDesktop(get);
    },

    unlockConversation: (conversationId: string) => {
        set((state) => ({
            slack: {
                ...state.slack!,
                conversations: state.slack!.conversations.map((c) =>
                    c.id === conversationId ? { ...c, unlocked: true } : c,
                ),
            },
        }));

        persistDesktop(get);
    },

    setDecisionMode: (active: boolean) => {
        set((state) => ({
            slack: {
                ...state.slack!,
                slackDecision: {
                    ...state.slack!.slackDecision,
                    active: active,
                },
            },
        }));
        persistDesktop(get);
    },

    setDecisionChoice: (choice: DecisionChoice) => {
        set((state) => ({
            slack: {
                ...state.slack!,
                slackDecision: {
                    ...state.slack!.slackDecision,
                    choice: choice,
                },
            },
        }));
        persistDesktop(get);
    },

    incrementAttempts: () => {
        set((state) => ({
            slack: {
                ...state.slack!,
                slackDecision: {
                    ...state.slack!.slackDecision,
                    attempts: state.slack!.slackDecision.attempts + 1,
                },
            },
        }));
        persistDesktop(get);
    },

    startTyping: (conversationId, authorId) => {
        set((state) => ({
            slack: {
                ...state.slack!,
                typing: {
                    conversationId,
                    authorId,
                },
            },
        }));
    },

    stopTyping: () => {
        set((state) => ({
            slack: {
                ...state.slack!,
                typing: null,
            },
        }));
    },
}));
