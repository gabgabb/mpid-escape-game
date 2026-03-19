import { SafariController } from "@/src/core/apps/types";
import { useDesktopStore } from "@/src/store/desktop-store";
import Image from "next/image";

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
    const logoutLabFolder = useDesktopStore((s) => s.logoutLabFolder);

    const projects = [
        {
            title: "Aurora",
            owner: "John Doe",
            created: "02/03/2026",
            modified: "10/03/2026",
            url: "/dashboard/projects/aurora",
        },
        {
            title: "iPS_amplification",
            owner: "John Doe",
            created: "28/07/2025",
            modified: "28/07/2025",
        },
        {
            title: "Notes",
            owner: "John Doe",
            created: "29/04/2025",
            modified: "29/04/2025",
        },
        {
            title: "Reporter lines",
            owner: "John Doe",
            created: "03/02/2026",
            modified: "05/02/2026",
        },
        {
            title: "Mouse lines",
            owner: "John Doe",
            created: "15/01/2025",
            modified: "15/01/2025",
        },
        {
            title: "Imaging",
            owner: "John Doe",
            created: "20/11/2025",
            modified: "20/11/2025",
        },
    ];

    const logout = () => {
        logoutLabFolder();
        safari.push({
            kind: "page",
            url: "https://labfolder.internal/",
        });
    };

    return (
        <div className="bg-background flex h-full overflow-hidden text-(--text-primary)">
            <div className="w-60 border-r border-(--border-soft) bg-(--sidebar)">
                <div className="flex items-center justify-start gap-2 border-b border-(--border-soft) p-4">
                    <Image
                        className="rounded-md"
                        src="/icones/labfolder.webp"
                        alt="Labfolder Logo"
                        width={32}
                        height={32}
                    />
                    <div className="font-semibold">Labfolder</div>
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

            <div className="flex flex-1 flex-col">
                <div className="flex items-center justify-between border-b border-(--border-soft) bg-(--window) px-6 py-4 backdrop-blur-xl">
                    <div>
                        <div className="text-lg font-semibold">MPI-CBG</div>
                        <div className="text-xs text-(--text-secondary)">
                            Grapin-Botton LAB
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button className="rounded-md bg-cyan-600 px-4 py-2 text-white transition-colors hover:bg-cyan-700">
                            Create project
                        </button>
                        <button
                            onClick={logout}
                            className="rounded-md bg-red-600 px-4 py-2 text-white transition-colors hover:bg-red-700"
                        >
                            Logout
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 pb-16">
                    <h2 className="mb-4 text-xl font-semibold">John Doe</h2>

                    <div className="rounded-lg border border-(--border-soft) bg-(--window) shadow-(--shadow-window)">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-(--border-soft) bg-(--window) text-(--text-secondary)">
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
