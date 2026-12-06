import { LiteratureList } from "@/components/literature/LiteratureList";
import { LiteratureShell } from "@/components/literature/LiteratureShell";
import { getLiteraturePieces } from "@/sanity/lib/client";

export default async function ArticlesPage() {
    const pieces = await getLiteraturePieces("articles");

    return (
        <LiteratureShell>
            <LiteratureList category="articles" pieces={pieces} />
        </LiteratureShell>
    );
}
