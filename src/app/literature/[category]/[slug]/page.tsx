import { notFound } from "next/navigation";
import { LiteraturePieceView } from "@/components/literature/LiteraturePieceView";
import { getLiteraturePiece } from "@/sanity/lib/client";
import type { LiteratureCategory } from "@/sanity/lib/types";

const isLiteratureCategory = (value: string): value is LiteratureCategory =>
    value === "poetry" || value === "articles";

export default async function LiteraturePiecePage({
    params,
}: PageProps<"/literature/[category]/[slug]">) {
    const { category, slug } = await params;
    if (!isLiteratureCategory(category)) notFound();

    const piece = await getLiteraturePiece(category, slug);
    if (!piece) notFound();

    return <LiteraturePieceView piece={piece} />;
}
