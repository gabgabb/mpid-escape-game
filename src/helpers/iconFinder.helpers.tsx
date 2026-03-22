import { FsNode } from "@/src/core/fs/types";
import Image from "next/image";

export function iconFor(node: FsNode, name: string) {
    if (node.type === "dir")
        return (
            <Image
                src={"/icones/folder.webp"}
                alt={"Folder"}
                width={60}
                height={60}
                priority
            />
        );

    if (name.endsWith(".png") || name.endsWith(".webp"))
        return (
            <Image
                src="/icones/image.webp"
                alt="Image"
                width={60}
                height={60}
                priority
            />
        );
    if (name.endsWith(".pdf"))
        return (
            <Image
                src="/icones/pdf.webp"
                alt="PDF"
                width={60}
                height={60}
                priority
            />
        );
    if (name.endsWith(".txt"))
        return (
            <Image
                src="/icones/page.webp"
                alt="Text"
                width={60}
                height={60}
                priority
            />
        );

    if (name.endsWith(".csv"))
        return (
            <Image src="/icones/csv.webp" alt="Csv" width={60} height={60} />
        );

    if (name.endsWith(".rtf"))
        return (
            <Image src="/icones/rtf.webp" alt="Rtf" width={60} height={60} />
        );
    if (name.endsWith(".zip"))
        return (
            <Image
                src={"/icones/zip.webp"}
                alt={"Zip"}
                width={60}
                height={60}
                priority
            />
        );

    if (node.type === "app") {
        if (typeof node.icon === "string") {
            return (
                <Image
                    src={node.icon}
                    alt={node.id}
                    width={40}
                    height={40}
                    priority
                />
            );
        } else {
            return node.icon;
        }
    }

    return (
        <Image
            src="/icones/page.webp"
            alt="File"
            width={60}
            height={60}
            priority
        />
    );
}
