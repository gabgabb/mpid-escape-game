import { SafariController } from "@/src/core/apps/types";

function SidebarItem({ label, active }: { label: string; active?: boolean }) {
    return (
        <div
            className={`cursor-pointer rounded-md px-3 py-2 text-sm transition-colors ${
                active
                    ? "bg-(--button-secondary-bg) text-(--text-primary)"
                    : "text-(--text-secondary) hover:bg-(--button-secondary-hover)"
            }`}
        >
            {label}
        </div>
    );
}

export function LabFolderDashboard({ safari }: { safari: SafariController }) {
    const projects = [
        {
            title: "Aurora",
            owner: "Julie Warin",
            created: "02/03/2026",
            modified: "10/03/2026",
            url: "/dashboard/projects/aurora",
        },
        {
            title: "iPS_amplification",
            owner: "Julie Warin",
            created: "28/07/2025",
            modified: "28/07/2025",
        },
        {
            title: "Julie notes",
            owner: "Julie Warin",
            created: "29/04/2025",
            modified: "29/04/2025",
        },
        {
            title: "Reporter line",
            owner: "Julie Warin",
            created: "03/02/2026",
            modified: "05/02/2026",
        },
    ];

    return (
        <div className="bg-background flex h-full text-(--text-primary)">
            {/* Sidebar */}
            <div className="w-60 border-r border-(--border-soft) bg-(--sidebar)">
                <div className="border-b border-(--border-soft) p-4 font-semibold">
                    Labfolder
                </div>

                <nav className="space-y-1 p-2">
                    <SidebarItem label="Notebook" />
                    <SidebarItem label="Projects" active />
                    <SidebarItem label="Templates" />
                    <SidebarItem label="Exports" />
                    <SidebarItem label="Signatures overview" />
                    <SidebarItem label="Groups" />
                    <SidebarItem label="Dashboard" />
                    <SidebarItem label="Apps" />
                </nav>
            </div>

            {/* Main */}
            <div className="flex flex-1 flex-col">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-(--border-soft) bg-(--window) px-6 py-4 backdrop-blur-xl">
                    <div>
                        <div className="text-lg font-semibold">MPI-CBG</div>
                        <div className="text-xs text-(--text-secondary)">
                            Grapin-Botton LAB
                        </div>
                    </div>

                    <button className="rounded-md bg-cyan-600 px-4 py-2 text-white transition-colors hover:bg-cyan-700">
                        Create project
                    </button>
                </div>

                {/* Content */}
                <div className="p-6">
                    <h2 className="mb-4 text-xl font-semibold">Julie Warin</h2>

                    <div className="overflow-hidden rounded-lg border border-(--border-soft) bg-(--window) shadow-(--shadow-window)">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-(--border-soft) text-(--text-secondary)">
                                <tr>
                                    <th className="px-4 py-3 font-medium">
                                        Title
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Owner
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Created
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Modified
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {projects.map((p) => (
                                    <tr
                                        key={p.title}
                                        className={`cursor-pointer border-t border-(--border-soft) transition-colors hover:bg-(--bg-row-even)`}
                                        onClick={() => {
                                            if (p.url) {
                                                safari.push({
                                                    kind: "page",
                                                    url: `https://labfolder.internal${p.url}`,
                                                });
                                            }
                                        }}
                                    >
                                        <td className="px-4 py-3">{p.title}</td>
                                        <td className="px-4 py-3 text-(--text-secondary)">
                                            {p.owner}
                                        </td>
                                        <td className="px-4 py-3 text-(--text-secondary)">
                                            {p.created}
                                        </td>
                                        <td className="px-4 py-3 text-(--text-secondary)">
                                            {p.modified}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
