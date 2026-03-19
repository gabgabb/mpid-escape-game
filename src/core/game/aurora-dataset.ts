import { FsNode } from "@/src/core/fs/types";

export const auroraDataset: Record<string, FsNode> = {
    raw_images: {
        type: "dir",
        children: {
            "cell_01.png": { type: "file", content: "" },
            "cell_02.png": { type: "file", content: "" },
            "cell_03.png": { type: "file", content: "" },
        },
    },

    processed_images: {
        type: "dir",
        children: {
            "figure2.png": { type: "file", content: "" },
            "figure2_duplicate.png": { type: "file", content: "" },
        },
    },

    experiments: {
        type: "dir",
        children: {
            "experiment07.txt": {
                type: "file",
                content: "FAILED – inconsistent signal",
            },
            "experiment08.txt": {
                type: "file",
                content: "FAILED – not reproducible",
            },
        },
    },

    "notes.txt": {
        type: "file",
        content: `
Raw data incomplete

Remember FAIR principles

Findable
Accessible
Interoperable
Reusable

---- Internal note ----

The remaining datasets are stored on the HPC cluster.

Access is restricted.

Only the IT specialist has the credentials required to connect to the HPC.
`,
    },
};
