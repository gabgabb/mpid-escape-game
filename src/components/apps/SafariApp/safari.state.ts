import { useDesktopStore } from "@/src/store/desktop-store";
import { useEffect, useMemo, useState } from "react";

export type SafariLocation =
    | { kind: "home" }
    | { kind: "search"; query: string }
    | { kind: "page"; url: string }
    | { kind: "error" };

function parseInput(input: string): SafariLocation {
    const value = input.trim();

    if (!value) return { kind: "home" };

    if (value.startsWith("http://") || value.startsWith("https://")) {
        try {
            const url = new URL(value);
            url.protocol = "https:";

            return { kind: "page", url: url.toString() };
        } catch {
            return { kind: "error" };
        }
    }

    const domainPattern = /^([a-z0-9-]+\.)+[a-z]{2,}$/i;

    if (domainPattern.test(value)) {
        return { kind: "page", url: `https://${value}` };
    }

    return {
        kind: "page",
        url: `https://google.com/search?q=${encodeURIComponent(value)}`,
    };
}

function locationToInput(loc: SafariLocation): string {
    if (loc.kind === "page") return loc.url;
    if (loc.kind === "search") return loc.query;
    return "";
}

export function useSafariState() {
    const [inputValue, setInputValue] = useState<string>("");
    const [clearanceLevel, setClearanceLevel] = useState(0);

    const history = useDesktopStore((s) => s.safariHistory);
    const index = useDesktopStore((s) => s.safariIndex);
    const setSafariHistory = useDesktopStore((s) => s.setSafariHistory);

    const location = useMemo(() => {
        return history[index] ?? { kind: "home" };
    }, [history, index]);

    const [isLoading, setIsLoading] = useState<boolean>(false);

    const hasAccess = (required?: number) =>
        !required || clearanceLevel >= required;

    useEffect(() => {
        setInputValue(locationToInput(location));
    }, [location]);

    const push = (loc: SafariLocation) => {
        setIsLoading(true);

        setTimeout(() => {
            const newHistory = [...history.slice(0, index + 1), loc];
            const newIndex = newHistory.length - 1;

            setSafariHistory(newHistory, newIndex);

            setIsLoading(false);
        }, 400);
    };

    const navigateInput = (input: string) => {
        const loc = parseInput(input);
        push(loc);
    };

    return {
        location,
        hasAccess,
        clearanceLevel,
        setClearanceLevel,
        navigateInput,
        inputValue,
        setInputValue,
        currentInput: locationToInput(location),
        push,
        back: () => {
            if (index > 0) {
                setSafariHistory(history, index - 1);
            }
        },

        forward: () => {
            if (index < history.length - 1) {
                setSafariHistory(history, index + 1);
            }
        },
        home: () => push({ kind: "home" }),
        reload: () => push(location),
        canGoBack: index > 0,
        canGoForward: index < history.length - 1,
        isLoading,
    };
}
