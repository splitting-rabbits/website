import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/literature/LiteraturePieceView";
import { getFilmographyArticle } from "@/sanity/lib/client";

export default async function FilmographyArticlePage({
    params,
}: PageProps<"/filmography/read-more/[slug]">) {
    const { slug } = await params;
    const article = await getFilmographyArticle(slug);
    if (!article) notFound();

    return <ArticlePage piece={article} />;
}
