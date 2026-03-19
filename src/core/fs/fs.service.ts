import { APP_ICONS } from "@/src/core/apps/icon-map";
import { APP_REGISTRY } from "@/src/core/apps/registry";
import { auroraDataset } from "@/src/core/game/aurora-dataset";
import { useDesktopStore } from "@/src/store/desktop-store";
import { resolvePath } from "./resolve";
import { FsNode } from "./types";

function searchNode(
    node: FsNode,
    path: string[],
    query: string,
    results: Array<{ name: string; node: FsNode; path: string[] }>,
) {
    if (node.type === "dir") {
        for (const [name, child] of Object.entries(node.children)) {
            const nextPath = [...path, name];

            if (name.toLowerCase().includes(query)) {
                results.push({ name, node: child, path: nextPath });
            }

            searchNode(child, nextPath, query, results);
        }
    }
}

const applicationsDir: FsNode = {
    type: "dir",
    children: Object.fromEntries(
        Object.entries(APP_REGISTRY)
            .filter(([, app]) => app.showInDock && app.showOnDesktop)
            .map(([id, app]) => [
                `${app.title}`,
                {
                    type: "app",
                    id: id,
                    title: app.title,
                    icon: APP_ICONS[app.icon],
                },
            ]),
    ),
};

const root: FsNode = {
    type: "dir",
    children: {
        home: {
            type: "dir",
            children: {
                user: {
                    type: "dir",
                    children: {
                        Desktop: {
                            type: "dir",
                            children: {
                                "experiment_notes.txt": {
                                    type: "file",
                                    content:
                                        "Check endothelial-epithelial interaction assay tomorrow.",
                                },

                                "microscope_schedule.xlsx": {
                                    type: "file",
                                    content: "",
                                },
                            },
                        },
                        Documents: {
                            type: "dir",
                            children: {
                                "CV_Gabriel_EN.pdf": {
                                    type: "file",
                                    content: "",
                                },
                                "cover-letter.txt": {
                                    type: "file",
                                    content: "Dear recruiter...",
                                },
                                scRNAseq: {
                                    type: "dir",
                                    children: {
                                        "pancreas_dev_dataset.h5ad": {
                                            type: "file",
                                            content: "",
                                        },

                                        "cluster_annotations.csv": {
                                            type: "file",
                                            content: "cell_type,cluster_id",
                                        },

                                        "cell_metadata.tsv": {
                                            type: "file",
                                            content: "",
                                        },
                                    },
                                },
                                Microscopy: {
                                    type: "dir",
                                    children: {
                                        "organoid_day14.tif": {
                                            type: "file",
                                            content: "",
                                        },

                                        "endothelial_tracking.lif": {
                                            type: "file",
                                            content: "",
                                        },

                                        "confocal_stack_07.czi": {
                                            type: "file",
                                            content: "",
                                        },
                                    },
                                },
                                Publications: {
                                    type: "dir",
                                    children: {
                                        "Iqbal et al. 2025_CellStemCell.pdf": {
                                            type: "file",
                                            content: "",
                                        },

                                        "Lee et al. 2025_NatCellBio.pdf": {
                                            type: "file",
                                            content: "",
                                        },

                                        "Gerri et al. 2020_Nature.pdf": {
                                            type: "file",
                                            content: "",
                                        },
                                    },
                                },
                                Grants: {
                                    type: "dir",
                                    children: {
                                        "Guide for applicants_MSCA PF 2025.pdf":
                                            {
                                                type: "file",
                                                content: "",
                                            },

                                        "information-for-applicants_he-erc-stg-cog_en.pdf":
                                            {
                                                type: "file",
                                                content: "",
                                            },

                                        "Guidelines.pdf": {
                                            type: "file",
                                            content: "",
                                        },
                                        "LI Guidelines.pdf": {
                                            type: "file",
                                            content: "",
                                        },
                                    },
                                },

                                Analysis: {
                                    type: "dir",
                                    children: {
                                        "scanpy_pipeline.py": {
                                            type: "file",
                                            content: `
import scanpy as sc
adata = sc.read_h5ad("pancreas_dev_dataset.h5ad")
sc.pp.normalize_total(adata)
sc.tl.umap(adata)
`,
                                        },

                                        "wgcna_network.R": {
                                            type: "file",
                                            content: `
library(WGCNA)
# gene coexpression network
`,
                                        },

                                        "regulon_analysis_SCENIC.ipynb": {
                                            type: "file",
                                            content: "",
                                        },
                                    },
                                },

                                Protocols: {
                                    type: "dir",
                                    children: {
                                        "organoid_culture_protocol.md": {
                                            type: "file",
                                            content: `
# Human pancreatic organoid culture

1. Dissociate tissue
2. Embed in Matrigel
3. Culture in expansion medium
`,
                                        },

                                        "single_cell_library_prep.md": {
                                            type: "file",
                                            content: `
10x Genomics library preparation
`,
                                        },
                                    },
                                },
                            },
                        },
                        Downloads: {
                            type: "dir",
                            children: {
                                "dataset_backup.tar.gz": {
                                    type: "file",
                                    content: "",
                                },

                                "cell_atlas_reference.h5ad": {
                                    type: "file",
                                    content: "",
                                },
                            },
                        },
                        Shared: {
                            type: "dir",
                            children: {
                                "lab_meeting_notes.md": {
                                    type: "file",
                                    content: `
Next meeting: Thursday 10:00
Topic: Pancreatic morphogenesis
`,
                                },

                                "team_photo.png": {
                                    type: "file",
                                    content: "",
                                },
                            },
                        },
                    },
                },
            },
        },
        apps: applicationsDir,
    },
};

let cwd: string[] = ["home", "user"];

export const FS = {
    getCwd() {
        return [...cwd];
    },

    pwd() {
        return "/" + cwd.join("/");
    },

    cd(path: string) {
        const { node, cwd: next } = resolvePath(root, cwd, path);
        if (!node || node.type !== "dir") {
            throw new Error("Not a directory");
        }
        cwd = next;
    },

    ls(path = ".") {
        const { node } = resolvePath(root, cwd, path);
        if (!node || node.type !== "dir") {
            throw new Error("Not a directory");
        }
        return Object.keys(node.children);
    },

    readFile(path: string[]) {
        let node: FsNode = root;
        for (const p of path) {
            if (node.type !== "dir") {
                throw new Error("Not a file");
            }
            node = node.children[p];
        }
        if (node.type !== "file") {
            throw new Error("Not a file");
        }
        return node.content;
    },

    addDir(path: string[], name: string, children: Record<string, FsNode>) {
        let node: FsNode = root;

        for (const p of path) {
            if (node.type !== "dir") return;
            node = node.children[p];
        }

        if (node.type !== "dir") return;

        node.children[name] = {
            type: "dir",
            children,
        };
    },

    // writeFile(path: string, content: string) {
    //     const { node } = resolvePath(root, cwd, path);
    //     if (!node || node.type !== "file") {
    //         throw new Error("Not a file");
    //     }
    //     node.content = content;
    // },

    // touch(name: string) {
    //     const { node } = resolvePath(root, cwd, ".");
    //     if (!node || node.type !== "dir") return;
    //     node.children[name] = { type: "file", content: "" };
    // },
    //
    // mkdir(name: string) {
    //     const { node } = resolvePath(root, cwd, ".");
    //     if (!node || node.type !== "dir") return;
    //     node.children[name] = { type: "dir", children: {} };
    // },

    getNode(path: string[] = cwd) {
        let node: FsNode = root;
        for (const p of path) {
            if (node.type !== "dir") return null;
            node = node.children[p];
        }
        return node;
    },

    search(query: string) {
        const results: Array<{ name: string; node: FsNode; path: string[] }> =
            [];
        searchNode(root, [], query.toLowerCase(), results);
        return results;
    },
};

export function restoreGameData() {
    const state = useDesktopStore.getState();

    if (state.progress.flags["auroraDatasetUnlocked"]) {
        if (!FS.getNode(["home", "user", "Downloads", "Aurora_dataset"])) {
            FS.addDir(
                ["home", "user", "Downloads"],
                "Aurora_dataset",
                auroraDataset,
            );
        }
    }
}
