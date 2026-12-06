import { LiteratureList } from "@/components/literature/LiteratureList";
import { LiteratureShell } from "@/components/literature/LiteratureShell";
import { getLiteraturePieces } from "@/sanity/lib/client";

export default async function PoetryPage() {
    const pieces = await getLiteraturePieces("poetry");

    return (
        <LiteratureShell>
            <LiteratureList category="poetry" pieces={pieces} />
        </LiteratureShell>
    );
}
