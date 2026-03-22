import { useDesktopStore } from "@/src/store/desktop-store";
import { FS } from "../fs/fs.service";

function createEndFile(choice: string) {
    const store = useDesktopStore.getState();

    const { finishedAt, startedAt } = store.progress;
    let finalTime = "00:00:00";
    if (finishedAt && startedAt) {
        const ms = finishedAt - startedAt;
        const totalSeconds = Math.floor(ms / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        if (hours > 0) {
            finalTime = `${hours}h ${minutes}min and ${seconds.toString().padStart(2, "0")}s`;
        }
        finalTime = `${minutes}min and ${seconds.toString().padStart(2, "0")}s`;
    }

    const content = `
# AURORA — Final Assessment
&nbsp;
### Decision Taken : **${choice.toUpperCase()}**

### You reached this decision in **${finalTime}**.

---

You reached the end of the escape game.

Thank you for playing.
We hope you enjoyed it.

---

## Credits

**Game Design**  : [Julie Warin](https://www.linkedin.com/in/julie-warin-59a371172/)

**Development** : [Gabriel Filiot](https://www.linkedin.com/in/gabriel-filiot-475277209/)



`;

    FS.writeFile(
        ["home", "user", "Documents"],
        "aurora_final_report.md",
        content,
    );
}

export function openEndFile(choice: string) {
    createEndFile(choice);

    const store = useDesktopStore.getState();

    const path = ["home", "user", "Documents"];

    store.setActiveFile({
        name: "aurora_final_report.md",
        path,
    });
    store.openApp("preview");
}
