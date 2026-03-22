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

                                scRNAseq: {
                                    type: "dir",
                                    children: {
                                        "celltype_by_paper_markers.csv": {
                                            type: "file",
                                            content: "",
                                        },
                                        "DimPlot_UMAP_by_disease_res_0.2.pdf": {
                                            type: "file",
                                            content: "",
                                        },

                                        "DimPlot_UMAP_by_technology_res_0.2.pdf":
                                            {
                                                type: "file",
                                                content: "",
                                            },

                                        "DimPlot_UMAP_clusters_res_0.2.pdf": {
                                            type: "file",
                                            content: "",
                                        },
                                    },
                                },
                                Microscopy: {
                                    type: "dir",
                                    children: {
                                        "Picture_for_slide_GFP.webp": {
                                            type: "file",
                                            content: "",
                                        },
                                        "Picture_for_slide_Merge.webp": {
                                            type: "file",
                                            content: "",
                                        },
                                        "Picture_for_slide_nuclei.webp": {
                                            type: "file",
                                            content: "",
                                        },
                                        "Picture_for_slide_mCherry.webp": {
                                            type: "file",
                                            content: "",
                                        },
                                        "Picture_for_slide_nuclei_GFP.webp": {
                                            type: "file",
                                            content: "",
                                        },
                                        "Picture_for_slide_nuclei_mCherry.webp":
                                            {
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
                                        "PCA_plots.rtf": {
                                            type: "file",
                                            content: "",
                                        },
                                        "WGCNA_draft_code.rtf": {
                                            type: "file",
                                            content: "",
                                        },

                                        "WGCNA_timecourse.rtf": {
                                            type: "file",
                                            content: "",
                                        },
                                    },
                                },

                                Protocols: {
                                    type: "dir",
                                    children: {
                                        "SOP_iEC_differentiation_201125.pdf": {
                                            type: "file",
                                            content: "",
                                        },
                                        "SOP_micropatterning_JW.pdf": {
                                            type: "file",
                                            content: "",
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

    writeFile(path: string[], name: string, content: string) {
        let node: FsNode = root;

        for (const p of path) {
            if (node.type !== "dir") return;
            node = node.children[p];
        }

        if (node.type !== "dir") return;

        node.children[name] = {
            type: "file",
            content,
        };
    },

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
