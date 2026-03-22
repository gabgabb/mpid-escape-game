const PATH_MAP: Record<string, string> = {
    "home/user/Documents/Analysis": "/dataset",
    "home/user/Documents/scRNAseq": "/dataset",
    "home/user/Downloads/Aurora_dataset/quantifications": "/dataset",
};

export function resolvePublicPath(file: { name: string; path: string[] }) {
    const key = file.path.join("/");
    const base = PATH_MAP[key];

    if (!base) return null;

    return `${base}/${file.name}`;
}
