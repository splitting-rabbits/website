import Image from "next/image";
import Link from "next/link";
import { getSanityImageUrl, isSanityConfigured } from "@/sanity/lib/client";
import type { LiteratureCategory, LiteraturePiece } from "@/sanity/lib/types";

const categoryTitles: Record<LiteratureCategory, string> = {
    poetry: "Poetry",
    articles: "Articles",
};

export function LiteratureList({
    category,
    pieces,
}: {
    category: LiteratureCategory;
    pieces: LiteraturePiece[];
}) {
    const title = categoryTitles[category];

    return (
        <main className="mx-auto min-h-[65vh] w-full max-w-[90rem] px-5 pb-20 pt-28 text-black sm:px-8 sm:pt-36 lg:px-12">
            <Link
                href="/literature"
                className="mb-6 inline-block text-sm underline underline-offset-4 sm:text-base"
            >
                Back to Literature
            </Link>
            <h1 className="main-heading text-center">{title}</h1>
            <p className="mx-auto mt-4 max-w-2xl text-center leading-relaxed">
                {category === "poetry"
                    ? "Poems and other work by Jordan Storm."
                    : "Articles and essays by Jordan Storm."}
            </p>

            {pieces.length > 0 ? (
                <ul className="mx-auto mt-12 max-w-4xl divide-y divide-black/25 border-y border-black/25">
                    {pieces.map((piece) => {
                        const image = piece.featureImage ?? piece.artwork;
                        const imageUrl = getSanityImageUrl(image, 480);

                        return (
                            <li key={piece._id}>
                                <Link
                                    href={`/literature/${piece.category}/${piece.slug}`}
                                    className="group flex items-center gap-5 py-5 transition-colors hover:text-[#174D79] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174D79] sm:gap-8 sm:py-7"
                                >
                                    {imageUrl && image ? (
                                        <span className="relative block aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-sm sm:w-36">
                                            <Image
                                                src={imageUrl}
                                                alt={image.alt ?? ""}
                                                fill
                                                sizes="(max-width: 640px) 96px, 144px"
                                                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                            />
                                        </span>
                                    ) : null}
                                    <span className="min-w-0 flex-1">
                                        <span className="block font-helonik text-xl leading-tight sm:text-2xl">
                                            {piece.title}
                                        </span>
                                        {piece.subtitle ? (
                                            <span className="mt-2 block text-sm leading-relaxed sm:text-base">
                                                {piece.subtitle}
                                            </span>
                                        ) : null}
                                        {piece.publishedAt ? (
                                            <time
                                                className="mt-2 block text-xs text-black/65 sm:text-sm"
                                                dateTime={piece.publishedAt}
                                            >
                                                {new Date(piece.publishedAt).toLocaleDateString(
                                                    "en",
                                                    {
                                                        year: "numeric",
                                                        month: "long",
                                                        day: "numeric",
                                                        timeZone: "UTC",
                                                    },
                                                )}
                                            </time>
                                        ) : null}
                                    </span>
                                    <span aria-hidden="true" className="text-xl">
                                        →
                                    </span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            ) : (
                <p className="mx-auto mt-12 max-w-xl text-center leading-relaxed">
                    {isSanityConfigured
                        ? `There are no published ${title.toLowerCase()} yet. Please check back soon.`
                        : "Literature is being prepared. Published work will appear here."}
                </p>
            )}
        </main>
    );
}
