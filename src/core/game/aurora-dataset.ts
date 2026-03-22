import { FsNode } from "@/src/core/fs/types";

export const auroraDataset: Record<string, FsNode> = {
    quantifications: {
        type: "dir",
        children: {
            "cleaned.csv": { type: "file", content: "" },
            "raw.csv": { type: "file", content: "" },
        },
    },
    draft: {
        type: "dir",
        children: {
            "Figure1_final_version1.pdf": { type: "file", content: "" },
            "Figure1_final_version2.pdf": { type: "file", content: "" },
            "Figure1_final_version2_corrected.pdf": {
                type: "file",
                content: "",
            },
            "Figure1_final_version2_corrected_corrected.pdf": {
                type: "file",
                content: "",
            },
            "IF_final_slide_for_meeting.pdf": { type: "file", content: "" },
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
