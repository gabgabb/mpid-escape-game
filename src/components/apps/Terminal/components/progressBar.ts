import { TerminalLine } from "@/src/core/apps/types";

export function progressBar(
    label: string,
    duration = 2000,
    push: (type: TerminalLine["type"], text: string) => void,
) {
    const steps = 20;
    let i = 0;

    const interval = setInterval(() => {
        i++;

        const bar =
            "[" +
            "█".repeat(i) +
            "▒".repeat(steps - i) +
            "] " +
            Math.round((i / steps) * 100) +
            "%";

        push("info", `${label.padEnd(20)} ${bar}`);

        if (i >= steps) {
            clearInterval(interval);
        }
    }, duration / steps);
}
