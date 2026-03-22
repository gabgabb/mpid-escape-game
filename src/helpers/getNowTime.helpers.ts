export function getNowTime() {
    const now = new Date();
    return now.toTimeString().slice(0, 5);
}
