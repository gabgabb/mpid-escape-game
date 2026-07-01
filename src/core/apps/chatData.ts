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
    "text-rose-500",
    "text-red-300",
    "text-orange-300",
    "text-amber-300",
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
    luna: {
        id: "luna",
        name: "luna",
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
        id: "system",
        name: "System",
        avatar: "https://api.dicebear.com/9.x/bottts/svg?seed=Avery&backgroundColor=b6e3f4",
    },
    max: {
        id: "max",
        name: "Max",
        avatar: "https://api.dicebear.com/9.x/micah/svg?seed=Emery&backgroundColor=b6e3f4",
    },
    liam: {
        id: "liam",
        name: "Liam",
        avatar: "https://api.dicebear.com/9.x/micah/svg?seed=Robert&backgroundColor=b6e3f4",
    },
    elena: {
        id: "elena",
        name: "Elena",
        avatar: "https://api.dicebear.com/9.x/micah/svg?seed=Elena&backgroundColor=b6e3f4",
    },
    sofia: {
        id: "sofia",
        name: "Sofia",
        avatar: "https://api.dicebear.com/9.x/micah/svg?seed=Eden&backgroundColor=b6e3f4",
    },
    jonas: {
        id: "jonas",
        name: "Jonas",
        avatar: "https://api.dicebear.com/9.x/micah/svg?seed=Jonas&backgroundColor=b6e3f4",
    },
    nina: {
        id: "nina",
        name: "Nina",
        avatar: "https://api.dicebear.com/9.x/micah/svg?seed=Brian&backgroundColor=b6e3f4",
    },
    unknown: {
        id: "unknown",
        name: "Unknown",
        avatar: "https://api.dicebear.com/9.x/shapes/svg?seed=Sarah",
    },
    player: {
        id: "player",
        name: "You",
        avatar: "/Cameleon.webp",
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
        description: "Institute-wide announcements and casual discussions",
        participants: ["alice", "luna", "marc", "liam", "nina", "max"],
        unreadCount: 6,
        messages: [
            {
                id: "g1",
                authorId: "alice",
                content: "Good morning everyone 👋",
                timestamp: "08:58",
                date: "2026-03-09",
                reactions: [{ emoji: "☀️", count: 4 }],
            },
            {
                id: "g2",
                authorId: "marc",
                content: "Reminder: seminar today at 11:00 (Galleria 2)",
                timestamp: "09:02",
                date: "2026-03-09",
                reactions: [{ emoji: "📢", count: 3 }],
            },
            {
                id: "g3",
                authorId: "nina",
                content: "Who’s presenting?",
                timestamp: "09:03",
                date: "2026-03-09",
            },
            {
                id: "g4",
                authorId: "marc",
                content: "External speaker from EMBL",
                timestamp: "09:04",
                date: "2026-03-09",
            },
            {
                id: "g5",
                authorId: "max",
                content: "Free lunch?",
                timestamp: "09:05",
                date: "2026-03-09",
                reactions: [
                    { emoji: "😂", count: 6 },
                    { emoji: "🍕", count: 2 },
                ],
            },
            {
                id: "g6",
                authorId: "luna",
                content: "You’re asking the real questions",
                timestamp: "09:06",
                date: "2026-03-09",
                reactions: [{ emoji: "🔥", count: 3 }],
            },

            // subtle lab life realism
            {
                id: "g7",
                authorId: "liam",
                content:
                    "Does anyone have experience with removing batch effects properly?",
                timestamp: "09:18",
                date: "2026-03-09",
            },
            {
                id: "g8",
                authorId: "luna",
                content: "Depends what you mean by properly 😅",
                timestamp: "09:19",
                date: "2026-03-09",
                reactions: [{ emoji: "👀", count: 4 }],
            },
            {
                id: "g9",
                authorId: "nina",
                content: "Careful… that’s a dangerous question",
                timestamp: "09:20",
                date: "2026-03-09",
                reactions: [{ emoji: "⚠️", count: 3 }],
            },

            // subtle ethical foreshadowing
            {
                id: "g10",
                authorId: "alice",
                content:
                    "Reminder: Good Scientific Practice workshop this Friday",
                timestamp: "10:02",
                date: "2026-03-09",
                reactions: [
                    { emoji: "📚", count: 2 },
                    { emoji: "😴", count: 3 },
                ],
            },
            {
                id: "g11",
                authorId: "max",
                content: "Mandatory?",
                timestamp: "10:03",
                date: "2026-03-09",
            },
            {
                id: "g12",
                authorId: "alice",
                content: "Yes 😄",
                timestamp: "10:04",
                date: "2026-03-09",
            },

            // background realism + subtle tension
            {
                id: "g13",
                authorId: "liam",
                content: "Anyone else struggling with reproducibility lately?",
                timestamp: "11:12",
                date: "2026-03-09",
            },
            {
                id: "g14",
                authorId: "nina",
                content: "Always 😅",
                timestamp: "11:13",
                date: "2026-03-09",
                reactions: [{ emoji: "💀", count: 3 }],
            },
            {
                id: "g15",
                authorId: "luna",
                content: "If it works the first time, it’s probably wrong",
                timestamp: "11:14",
                date: "2026-03-09",
                reactions: [{ emoji: "😂", count: 5 }],
            },

            // small hidden clue tone
            {
                id: "g16",
                authorId: "liam",
                content: "Well… that would explain a few things",
                timestamp: "11:16",
                date: "2026-03-09",
                reactions: [{ emoji: "👀", count: 2 }],
            },
        ],
    },
    {
        id: "lab-meeting",
        name: "lab-meeting",
        type: "channel",
        unlocked: true,
        description: "Weekly lab meetings and updates",
        participants: ["liam", "elena", "sofia", "max"],
        unreadCount: 5,
        messages: [
            {
                id: "lm1",
                authorId: "elena",
                content: "Reminder: Lab meeting tomorrow 09:00 (Galleria 1)",
                timestamp: "16:12",
                date: "2026-03-02",
                reactions: [{ emoji: "📌", count: 2 }],
            },
            {
                id: "lm2",
                authorId: "liam",
                content: "I’ll present the latest dataset",
                timestamp: "16:20",
                date: "2026-03-02",
            },
            {
                id: "lm3",
                authorId: "sofia",
                content: "Please include raw data QC this time",
                timestamp: "16:25",
                date: "2026-03-02",
                reactions: [{ emoji: "🙏", count: 2 }],
            },
            {
                id: "lm4",
                authorId: "liam",
                content: "Sure 👍",
                timestamp: "16:26",
                date: "2026-03-02",
            },

            // suspicious mismatch
            {
                id: "lm5",
                authorId: "max",
                content: "Slides looked much cleaner than last week 👀",
                timestamp: "10:11",
                date: "2026-03-03",
                reactions: [{ emoji: "👀", count: 3 }],
            },
            {
                id: "lm6",
                authorId: "sofia",
                content: "Yes… surprisingly clean",
                timestamp: "10:12",
                date: "2026-03-03",
            },
        ],
    },
    {
        id: "data-analysis",
        name: "data-analysis",
        type: "channel",
        unlocked: true,
        description: "Data processing and statistics",
        participants: ["liam", "max", "luna"],
        unreadCount: 7,
        messages: [
            {
                id: "da1",
                authorId: "max",
                content: "What filtering thresholds are we using?",
                timestamp: "14:02",
                date: "2026-03-08",
            },
            {
                id: "da2",
                authorId: "liam",
                content: "Still testing… depends on the outcome",
                timestamp: "14:05",
                date: "2026-03-08",
            },
            {
                id: "da3",
                authorId: "luna",
                content: "That’s… not how it’s supposed to work 😅",
                timestamp: "14:06",
                date: "2026-03-08",
                reactions: [{ emoji: "🚨", count: 2 }],
            },
            {
                id: "da4",
                authorId: "liam",
                content: "We just need something publishable",
                timestamp: "14:10",
                date: "2026-03-08",
                reactions: [{ emoji: "👀", count: 3 }],
            },
        ],
    },
    {
        id: "ethics-group",
        name: "ethics-group",
        type: "channel",
        unlocked: false,
        requiredRole: "CO",
        unreadCount: 4,
        description: "Restricted ethics compliance channel",
        participants: ["liam", "elena", "sofia", "system"],
        messages: [
            {
                id: "e0",
                authorId: "system",
                content:
                    "🔒 Channel restricted: Compliance clearance required.",
                timestamp: "08:00",
                date: "2026-03-10",
                type: "system",
            },

            {
                id: "e1",
                authorId: "liam",
                content:
                    "The raw data is really noisy… not sure we’ll get anything significant",
                timestamp: "23:48",
                date: "2026-03-10",
            },
            {
                id: "e2",
                authorId: "elena",
                content: "Focus on the trend, not the noise",
                timestamp: "23:52",
                date: "2026-03-10",
            },
            {
                id: "e3",
                authorId: "liam",
                content: "If I remove 3 outliers the p-value drops below 0.05",
                timestamp: "00:15",
                date: "2026-03-11",
            },
            {
                id: "e4",
                authorId: "elena",
                content: "Then it’s worth testing that version",
                timestamp: "00:17",
                date: "2026-03-11",
                reactions: [{ emoji: "✅", count: 2 }],
            },
            {
                id: "e5",
                authorId: "sofia",
                content: "Are we documenting these exclusions somewhere?",
                timestamp: "09:02",
                date: "2026-03-11",
            },
            {
                id: "e6",
                authorId: "liam",
                content: "Not yet",
                timestamp: "09:05",
                date: "2026-03-11",
            },
            {
                id: "e7",
                authorId: "elena",
                content: "Let’s not overcomplicate things for now",
                timestamp: "09:07",
                date: "2026-03-11",
                reactions: [{ emoji: "🤐", count: 2 }],
            },

            {
                id: "e8",
                authorId: "liam",
                content: "We only have approval for 20 animals, right?",
                timestamp: "18:22",
                date: "2026-03-04",
            },
            {
                id: "e9",
                authorId: "sofia",
                content: "Yes, and only for condition A",
                timestamp: "18:24",
                date: "2026-03-04",
            },
            {
                id: "e10",
                authorId: "liam",
                content: "We already used 12… and still no signal",
                timestamp: "21:10",
                date: "2026-03-06",
            },
            {
                id: "e11",
                authorId: "elena",
                content: "Try condition B as well",
                timestamp: "21:12",
                date: "2026-03-06",
                reactions: [{ emoji: "⚠️", count: 1 }],
            },
            {
                id: "e12",
                authorId: "sofia",
                content: "That’s not in the protocol",
                timestamp: "21:13",
                date: "2026-03-06",
            },
            {
                id: "e13",
                authorId: "elena",
                content: "It’s just exploratory",
                timestamp: "21:14",
                date: "2026-03-06",
            },

            {
                id: "e14",
                authorId: "liam",
                content:
                    "If we combine both batches we might reach significance",
                timestamp: "22:02",
                date: "2026-03-07",
            },
            {
                id: "e15",
                authorId: "sofia",
                content: "But batch 1 and batch 2 had different conditions",
                timestamp: "22:05",
                date: "2026-03-07",
            },
            {
                id: "e16",
                authorId: "elena",
                content: "We can justify it as biological variability",
                timestamp: "22:07",
                date: "2026-03-07",
                reactions: [{ emoji: "🤐", count: 2 }],
            },
        ],
    },
    {
        id: "animal-facility",
        name: "animal-facility",
        type: "channel",
        unlocked: true,
        description: "Animal experiments coordination",
        participants: ["liam", "sofia", "jonas"],
        unreadCount: 6,
        messages: [
            {
                id: "af1",
                authorId: "jonas",
                content: "Reminder: Animal usage must match approved protocol",
                timestamp: "08:10",
                date: "2026-03-04",
            },
            {
                id: "af2",
                authorId: "liam",
                content: "Yes, we’re still within limits 👍",
                timestamp: "08:15",
                date: "2026-03-04",
            },
            {
                id: "af3",
                authorId: "sofia",
                content: "We’re at 12/20 already 😬",
                timestamp: "08:16",
                date: "2026-03-04",
            },
            {
                id: "af4",
                authorId: "jonas",
                content: "And only for condition A",
                timestamp: "08:17",
                date: "2026-03-04",
            },

            {
                id: "af5",
                authorId: "liam",
                content: "We might need more if signal doesn’t show 🤔",
                timestamp: "19:02",
                date: "2026-03-06",
            },
            {
                id: "af6",
                authorId: "sofia",
                content: "That would require amendment approval",
                timestamp: "19:05",
                date: "2026-03-06",
            },
            {
                id: "af7",
                authorId: "liam",
                content: "Let’s see first…",
                timestamp: "19:06",
                date: "2026-03-06",
            },
        ],
    },
    {
        id: "coffee-room",
        name: "coffee-room",
        type: "channel",
        unlocked: true,
        description: "Important discussions ☕",
        participants: ["alice", "max", "liam"],
        unreadCount: 2,
        messages: [
            {
                id: "c1",
                authorId: "max",
                content: "Coffee machine is broken again ☕💀",
                timestamp: "09:12",
                date: "2026-03-09",
                reactions: [
                    { emoji: "😂", count: 5 },
                    { emoji: "😭", count: 2 },
                ],
            },
            {
                id: "c2",
                authorId: "alice",
                content: "This is the real crisis in this institute",
                timestamp: "09:13",
                date: "2026-03-09",
            },
            {
                id: "c3",
                authorId: "liam",
                content: "Honestly less stressful than my dataset right now",
                timestamp: "09:14",
                date: "2026-03-09",
            },
            {
                id: "c4",
                authorId: "max",
                content: "Still no signal?",
                timestamp: "09:15",
                date: "2026-03-09",
            },
            {
                id: "c5",
                authorId: "liam",
                content: "Depends how you look at it…",
                timestamp: "09:16",
                date: "2026-03-09",
            },
        ],
    },
    {
        id: "grant-prep",
        name: "grant-prep",
        type: "channel",
        unlocked: true,
        description: "Grant and publication preparation",
        participants: ["elena", "liam", "nina"],
        unreadCount: 3,
        messages: [
            {
                id: "gp1",
                authorId: "elena",
                content: "We need strong preliminary data for the grant",
                timestamp: "11:20",
                date: "2026-03-05",
            },
            {
                id: "gp2",
                authorId: "nina",
                content: "Deadline is in 2 weeks",
                timestamp: "11:21",
                date: "2026-03-05",
            },
            {
                id: "gp3",
                authorId: "elena",
                content: "Even a trend could be enough if presented well",
                timestamp: "11:22",
                date: "2026-03-05",
                reactions: [{ emoji: "📈", count: 2 }],
            },
        ],
    },
    {
        id: "incidents",
        name: "incidents",
        type: "channel",
        unlocked: true,
        description: "Reported issues and anomalies",
        participants: ["system", "jonas"],
        unreadCount: 3,
        messages: [
            {
                id: "in1",
                authorId: "system",
                content: "⚠️ Animal usage log mismatch detected",
                timestamp: "07:55",
                date: "2026-03-08",
                type: "system",
            },
            {
                id: "in2",
                authorId: "system",
                content: "⚠️ Missing documentation for dataset version v3",
                timestamp: "08:10",
                date: "2026-03-08",
            },
            {
                id: "in3",
                authorId: "jonas",
                content: "Looking into this 🔍",
                timestamp: "08:15",
                date: "2026-03-08",
            },
        ],
    },
    {
        id: "imaging-core",
        name: "imaging-core",
        type: "channel",
        unlocked: true,
        description: "Microscopy and imaging facility",
        participants: ["liam", "nina"],
        unreadCount: 2,
        messages: [
            {
                id: "ic1",
                authorId: "nina",
                content: "Your images from last week don’t match the raw files",
                timestamp: "13:45",
                date: "2026-03-09",
            },
            {
                id: "ic2",
                authorId: "liam",
                content: "I adjusted contrast for clarity",
                timestamp: "13:46",
                date: "2026-03-09",
            },
            {
                id: "ic3",
                authorId: "nina",
                content: "It’s more than contrast…",
                timestamp: "13:48",
                date: "2026-03-09",
                reactions: [{ emoji: "👀", count: 2 }],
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
    {
        id: "dm-liam-sofia",
        name: "Sofia",
        type: "dm",
        participants: ["liam", "sofia"],
        unlocked: true,
        unreadCount: 1,
        messages: [
            {
                id: "dm1",
                authorId: "sofia",
                content: "I’m a bit uncomfortable with how things are going",
                timestamp: "22:10",
                date: "2026-03-07",
            },
            {
                id: "dm2",
                authorId: "liam",
                content: "It’s just temporary… we’ll clean it later",
                timestamp: "22:12",
                date: "2026-03-07",
            },
            {
                id: "dm3",
                authorId: "sofia",
                content: "That’s not how science works",
                timestamp: "22:13",
                date: "2026-03-07",
            },
        ],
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
        content:
            "Reorder the protocol pages. You need to be sure that you buffer is ready before dissecting.",
        typing: 3500,
        delay: 4000,
    },
    {
        authorId: "unknown",
        content:
            "Do you have light sources that operate outside the visible spectrum?",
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
    {
        authorId: "unknown",
        content:
            "Who is the bioinformatic expert in the lab? May be he can login.",
        typing: 3000,
        delay: 2000,
    },
];

export const HINT_IDR_FAILED_1 = [
    {
        authorId: "unknown",
        content: "The submission failed.",
        typing: 2500,
        delay: 2000,
    },
    {
        authorId: "unknown",
        content: "Try to focus on the actions.",
        typing: 2500,
        delay: 2000,
    },
];

export const HINT_IDR_FAILED_2 = [
    {
        authorId: "unknown",
        content: "The submission failed again.",
        typing: 2500,
        delay: 2000,
    },
    {
        authorId: "unknown",
        content: "Let's try a different approach.",
        typing: 2500,
        delay: 2000,
    },
    {
        authorId: "unknown",
        content:
            "Can you remind me which mammal was the first genetically engineered ?",
        typing: 2500,
        delay: 2000,
    },
];

export const HINT_IDR_FAILED_3 = [
    {
        authorId: "unknown",
        content:
            "I keep forgetting which lab animal enriched housing because of its complex social structure ?",
        typing: 2500,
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

export const END_ACT_3 = [
    {
        authorId: "unknown",
        content: "You have seen everything now.",
        typing: 3000,
        delay: 2000,
    },
    {
        authorId: "unknown",
        content:
            "Scientific misconduct. Environmental cost. Irreproducible data.",
        typing: 4000,
        delay: 3000,
    },
    {
        authorId: "unknown",
        content: "This project cannot continue as it is.",
        typing: 3000,
        delay: 3000,
    },
    {
        authorId: "unknown",
        content: "Three options remain.",
        typing: 2500,
        delay: 2500,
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
