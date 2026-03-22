export function diffMinutes(t1?: string, t2?: string) {
    if (!t1 || !t2) return 0;

    if (t1 === "now" || t2 === "now") return 0;

    const [h1, m1] = t1.split(":").map(Number);
    const [h2, m2] = t2.split(":").map(Number);

    if (
        Number.isNaN(h1) ||
        Number.isNaN(m1) ||
        Number.isNaN(h2) ||
        Number.isNaN(m2)
    ) {
        return 0;
    }

    const minutes1 = h1 * 60 + m1;
    const minutes2 = h2 * 60 + m2;

    return Math.abs(minutes2 - minutes1);
}
