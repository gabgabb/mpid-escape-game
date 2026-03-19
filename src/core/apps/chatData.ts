import { Role } from "@/src/core/game/users";

export const USER_COLORS = [
    "text-red-500",
    "text-orange-500",
    "text-amber-500",
    "text-green-500",
    "text-emerald-500",
    "text-teal-500",
    "text-cyan-500",
    "text-blue-500",
    "text-indigo-500",
    "text-purple-500",
    "text-pink-500",
];

export type User = {
    id: string;
    name: string;
    avatar: string;
};

export const USERS: Record<string, User> = {
    alice: {
        id: "alice",
        name: "Alice",
        avatar: "https://api.dicebear.com/9.x/micah/svg?seed=Amaya&backgroundColor=b6e3f4",
    },
    julie: {
        id: "julie",
        name: "Julie",
        avatar: "https://api.dicebear.com/9.x/micah/svg?seed=Leah&backgroundColor=b6e3f4",
    },
    marc: {
        id: "marc",
        name: "Marc",
        avatar: "https://api.dicebear.com/9.x/micah/svg?seed=Avery&backgroundColor=b6e3f4",
    },
    thomas: {
        id: "thomas",
        name: "Thomas",
        avatar: "https://api.dicebear.com/9.x/micah/svg?seed=Mason&backgroundColor=b6e3f4",
    },
    lea: {
        id: "lea",
        name: "Léa",
        avatar: "https://api.dicebear.com/9.x/micah/svg?seed=Chase&backgroundColor=b6e3f4",
    },
    system: {
        id: "systeme",
        name: "System",
        avatar: "https://api.dicebear.com/9.x/bottts/svg?seed=Avery&backgroundColor=b6e3f4",
    },
    max: {
        id: "max",
        name: "Max",
        avatar: "https://api.dicebear.com/9.x/micah/svg?seed=Emery&backgroundColor=b6e3f4",
    },
    unknown: {
        id: "unknown",
        name: "Unknown",
        avatar: "https://api.dicebear.com/9.x/shapes/svg?seed=Sarah",
    },
};

export type Message = {
    id: string;
    authorId: string;
    content: string;
    timestamp: string;
    date?: string;
    reactions?: {
        emoji: string;
        count: number;
    }[];
    type?: "normal" | "hint" | "system";
    read?: boolean;
};

export type Conversation = {
    id: string;
    name: string;
    type: "channel" | "dm";
    description?: string;
    participants?: string[];
    unlocked: boolean;
    requiredRole?: Role;
    unreadCount: number;
    messages: Message[];
};

export const CONVERSATIONS: Conversation[] = [
    {
        id: "general",
        name: "general",
        type: "channel",
        unlocked: true,
        description: "General chat about everything",
        participants: ["alice", "julie", "marc"],
        unreadCount: 3,
        messages: [
            {
                id: "g1",
                authorId: "alice",
                content: "Good morning everyone 👋",
                timestamp: "09:01",
                date: "2026-01-27",
            },
            {
                id: "g2",
                authorId: "marc",
                content: "Standup in 10 minutes",
                timestamp: "09:05",
                date: "2026-01-27",
                reactions: [{ emoji: "👍", count: 5 }],
            },
            {
                id: "g3",
                authorId: "julie",
                content: "@Marc can we push it 15min?",
                timestamp: "09:06",
                date: "2026-01-27",
            },
            {
                id: "g4",
                authorId: "marc",
                content: "Sure 👍",
                timestamp: "09:07",
                date: "2026-01-27",
            },
        ],
    },
    {
        id: "dev",
        name: "dev",
        type: "channel",
        unlocked: true,
        unreadCount: 12,
        description: "Discussion about the development of the app",
        participants: ["thomas", "alice", "julie"],
        messages: [
            {
                id: "d1",
                authorId: "julie",
                content: "CI failed again on main 😩",
                timestamp: "10:02",
                date: "2026-01-27",
            },
            {
                id: "d2",
                authorId: "thomas",
                content: "@Julie looks like a Node 20 vs 18 issue",
                timestamp: "10:03",
                date: "2026-01-27",
            },
            {
                id: "d3",
                authorId: "alice",
                content: "We really need to pin the version",
                timestamp: "10:04",
                date: "2026-01-27",
                reactions: [{ emoji: "🔥", count: 2 }],
            },
            {
                id: "d4",
                authorId: "thomas",
                content: "PR incoming",
                timestamp: "10:06",
                date: "2026-01-27",
                reactions: [{ emoji: "👀", count: 3 }],
            },
            {
                id: "d5",
                authorId: "julie",
                content: "Thanks 🙏",
                timestamp: "10:08",
                date: "2026-01-27",
            },
        ],
    },
    {
        id: "design",
        name: "design",
        type: "channel",
        unlocked: true,
        description: "Discussion about the design of the app",
        participants: ["lea"],
        unreadCount: 0,
        messages: [
            {
                id: "de1",
                authorId: "lea",
                content: "Uploaded new homepage mockups ✨",
                timestamp: "16:20",
                date: "2026-01-26",
                reactions: [
                    { emoji: "❤️", count: 3 },
                    { emoji: "🔥", count: 2 },
                ],
            },
        ],
    },
    {
        id: "ethics-group",
        name: "ethics-group",
        type: "channel",
        unlocked: false,
        requiredRole: "CO",
        unreadCount: 0,
        description: "Restricted ethics compliance channel",
        participants: ["thomas", "system", "lea"],
        messages: [
            {
                id: "e1",
                authorId: "system",
                content:
                    "🔒 Channel restricted: Compliance clearance required.",
                timestamp: "08:00",
                date: "2026-01-27",
                type: "system",
            },
        ],
    },
    {
        id: "incidents",
        name: "incidents",
        type: "channel",
        unlocked: true,
        description: "Incidents reported by the team",
        participants: ["thomas", "system"],
        unreadCount: 6,
        messages: [
            {
                id: "i1",
                authorId: "system",
                content: "🚨 Production error rate increased",
                timestamp: "22:41",
                date: "2026-01-26",
                type: "system",
            },
            {
                id: "i2",
                authorId: "system",
                content: "@oncall latency > 2.5s",
                timestamp: "22:42",
                date: "2026-01-26",
            },
            {
                id: "i3",
                authorId: "thomas",
                content: "Investigating",
                timestamp: "22:43",
                date: "2026-01-26",
                reactions: [{ emoji: "🚑", count: 1 }],
            },
        ],
    },
    {
        id: "random",
        name: "random",
        type: "channel",
        unlocked: true,
        description: "Random conversations",
        participants: ["alice", "max"],
        unreadCount: 1,
        messages: [
            {
                id: "r1",
                authorId: "max",
                content: "Coffee machine is broken again ☕💀",
                timestamp: "11:18",
                date: "2026-01-27",
                reactions: [
                    { emoji: "😂", count: 4 },
                    { emoji: "😭", count: 2 },
                ],
            },
            {
                id: "r2",
                authorId: "alice",
                content: "That thing is cursed",
                timestamp: "11:19",
                date: "2026-01-27",
            },
        ],
    },
    {
        id: "dm-unknown",
        name: "unknown",
        type: "dm",
        participants: ["unknown"],
        unlocked: true,
        unreadCount: 0,
        messages: [],
    },
];

export const INTRO_SEQUENCE = [
    {
        authorId: "unknown",
        content: "Is someone seeing this?",
        typing: 3000,
        delay: 4000,
    },
    {
        authorId: "unknown",
        content: "Don’t panic.",
        typing: 3000,
        delay: 4000,
    },
    {
        authorId: "unknown",
        content: "The lockdown protocol is activated.",
        typing: 3500,
        delay: 4000,
    },
    {
        authorId: "unknown",
        content: "This wasn't supposed to happen.",
        typing: 3500,
        delay: 4000,
    },
    {
        authorId: "unknown",
        content: "Everything is in my notes in my lab coat!",
        typing: 3500,
        delay: 4000,
    },
];

export const HINT_SEQUENCE_AFTER_INTRO_1 = [
    {
        authorId: "unknown",
        content: "The terminal won't help you much.",
        typing: 3000,
        delay: 3000,
    },
    {
        authorId: "unknown",
        content: "The lab notebook system was online.",
        typing: 3000,
        delay: 3500,
    },
    {
        authorId: "unknown",
        content: "Try using the browser.",
        typing: 2500,
        delay: 3000,
    },
];

export const HINT_SEQUENCE_AFTER_INTRO_2 = [
    {
        authorId: "unknown",
        content: "Search for LabFolder.",
        typing: 3000,
        delay: 3500,
    },
    {
        authorId: "unknown",
        content: "That's where the dataset should appear.",
        typing: 3000,
        delay: 3500,
    },
];

export const HINT_SEQUENCE_AFTER_INTRO_3 = [
    {
        authorId: "unknown",
        content: "You're close.",
        typing: 2500,
        delay: 3000,
    },
    {
        authorId: "unknown",
        content: "Everyone has access.",
        typing: 3500,
        delay: 3500,
    },
    {
        authorId: "unknown",
        content: "Reorder the protocol pages.",
        typing: 3500,
        delay: 4000,
    },
    {
        authorId: "unknown",
        content: "Are you sure that everything is written with the same pen?",
        typing: 3000,
        delay: 4000,
    },
];

export const HINT_SEQUENCE_AFTER_INTRO_4 = [
    {
        authorId: "unknown",
        content:
            "Good. You managed to access LabFolder, you’re on the right track.",
        typing: 3500,
        delay: 3000,
    },
    {
        authorId: "unknown",
        content: "I prepared a manuscript. It is ready to submit.",
        typing: 3500,
        delay: 3500,
    },
    {
        authorId: "unknown",
        content: "Project AURORA.",
        typing: 2500,
        delay: 4000,
    },
    {
        authorId: "unknown",
        content: "Only the lab director had permission to submit it.",
        typing: 3500,
        delay: 4000,
    },
];

export const HINT_SEQUENCE_AFTER_INTRO_4_5 = [
    {
        authorId: "unknown",
        content: "The conclusions seem too perfect… almost suspicious.",
        typing: 3500,
        delay: 3000,
    },
    {
        authorId: "unknown",
        content: "You should verify the data behind the figures.",
        typing: 3500,
        delay: 2500,
    },
];

export const HINT_SEQUENCE_AFTER_INTRO_4_8 = [
    {
        authorId: "unknown",
        content: "The raw data is not in the manuscript.",
        typing: 3500,
        delay: 3000,
    },
    {
        authorId: "unknown",
        content: "Check the downloaded files… you might find inconsistencies.",
        typing: 3500,
        delay: 2500,
    },
];

export const HINT_SEQUENCE_AFTER_INTRO_5 = [
    {
        authorId: "unknown",
        content:
            "You downloaded the data. Maybe you could use the HPC to verify it.",
        typing: 2500,
        delay: 2000,
    },
    {
        authorId: "unknown",
        content: "Try accessing the HPC terminal and verify the data.",
        typing: 3000,
        delay: 2000,
    },
];

export const COMMAND_LINE = [
    {
        authorId: "unknown",
        content: "The issue was known.",
        typing: 2500,
        delay: 2000,
    },
    {
        authorId: "unknown",
        content: "We discussed about this in the ethics group.",
        typing: 3500,
        delay: 3000,
    },
    {
        authorId: "unknown",
        content: "The evidences are there.",
        typing: 3000,
        delay: 3500,
    },
];

export const END_ACT_1 = [
    {
        authorId: "unknown",
        content:
            "Reconstruct how the decision to proceed was justified, despite lacking ethical approval.",
        typing: 4500,
        delay: 3000,
    },
    {
        authorId: "unknown",
        content: "Open the enveloppe.",
        typing: 2500,
        delay: 2000,
    },
    {
        authorId: "unknown",
        content:
            "Find what happened. You should check this link : https://idr.internal",
        typing: 2500,
        delay: 3000,
    },
];

export const END_ACT_2 = [
    {
        authorId: "unknown",
        content: "What are we gonna do?",
        typing: 2500,
        delay: 2000,
    },
    {
        authorId: "unknown",
        content: "We can't publish this.",
        typing: 2500,
        delay: 2000,
    },
    {
        authorId: "unknown",
        content: "But I need this paper for my career.",
        typing: 2500,
        delay: 2000,
    },
    {
        authorId: "unknown",
        content: "Maybe the secondary impact can save us.",
        typing: 2500,
        delay: 2000,
    },
];

export type ChatEvent =
    | { type: "typing:start"; conversationId: string; authorId: string }
    | { type: "typing:stop"; conversationId: string; authorId: string }
    | {
          type: "message:add";
          conversationId: string;
          message: {
              id: string;
              authorId: string;
              content: string;
              date: string;
              timestamp: string;
          };
      };
