import Image from "next/image";
import Link from "next/link";
import {
    PortableText,
    type PortableTextComponents,
} from "@portabletext/react";
import { getSanityImageUrl } from "@/sanity/lib/client";
import type { LiteratureImage, LiteraturePiece, LiteratureSection } from "@/sanity/lib/types";
import { LiteratureShell } from "./LiteratureShell";

const pageColors: Record<string, string> = {
    butter: "#FFF1C7",
    peach: "#FFE1C4",
    lime: "#B3DD4D",
    paper: "#EDEDED",
    blush: "#DFC0C6",
};

const headerColors: Record<string, string> = {
    ...pageColors,
    blue: "#174D79",
    orange: "#F08A24",
};

const overlayColors: Record<string, string> = {
    black: "#000000",
    white: "#FFFFFF",
    blue: "#174D79",
    orange: "#F08A24",
};

const textComponents: PortableTextComponents = {
    block: {
        normal: ({ children }) => (
            <p className="mb-5 leading-relaxed last:mb-0">{children}</p>
        ),
        h2: ({ children }) => (
            <h2 className="mb-4 mt-10 font-helonik text-2xl leading-tight sm:text-3xl">
                {children}
            </h2>
        ),
    },
    marks: {
        strong: ({ children }) => <strong className="font-bold">{children}</strong>,
        em: ({ children }) => <em>{children}</em>,
    },
};

function getColor(colors: Record<string, string>, name: string | undefined, fallback: string) {
    return name && colors[name] ? colors[name] : fallback;
}

function PublishedDate({ date }: { date?: string }) {
    if (!date) return null;

    return (
        <time dateTime={date}>
            {new Date(date).toLocaleDateString("en", {
                year: "numeric",
                month: "long",
                day: "numeric",
                timeZone: "UTC",
            })}
        </time>
    );
}

function SanityImage({
    image,
    className,
    sizes,
}: {
    image: LiteratureImage;
    className?: string;
    sizes: string;
}) {
    const src = getSanityImageUrl(image);
    if (!src) return null;

    return (
        <Image
            src={src}
            alt={image.alt ?? ""}
            fill
            sizes={sizes}
            className={className ?? "object-cover"}
        />
    );
}

function ArticleSection({ section }: { section: LiteratureSection }) {
    const placement = section.imagePlacement ?? "above";
    const imageUrl = section.image ? getSanityImageUrl(section.image, 1200) : undefined;
    const image = imageUrl && section.image ? (
        <figure className="min-w-0">
            <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                    src={imageUrl}
                    alt={section.image.alt ?? ""}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                />
            </div>
            {section.caption ? (
                <figcaption className="mt-2 text-sm leading-relaxed">
                    {section.caption}
                </figcaption>
            ) : null}
        </figure>
    ) : null;
    const text = section.text?.length ? (
        <div className="min-w-0">
            {section.heading ? (
                <h2 className="mb-4 font-helonik text-2xl leading-tight sm:text-3xl">
                    {section.heading}
                </h2>
            ) : null}
            <PortableText
                value={section.text}
                components={textComponents}
            />
        </div>
    ) : section.heading ? (
        <h2 className="font-helonik text-2xl leading-tight sm:text-3xl">
            {section.heading}
        </h2>
    ) : null;

    if (placement === "left" || placement === "right") {
        return (
            <section
                key={section._key}
                className="grid items-start gap-6 py-8 md:grid-cols-2 md:gap-10"
            >
                {placement === "left" ? image : text}
                {placement === "left" ? text : image}
            </section>
        );
    }

    return (
        <section key={section._key} className="space-y-6 py-8">
            {placement === "above" ? image : text}
            {placement === "above" ? text : image}
        </section>
    );
}

function PoemPage({ piece }: { piece: LiteraturePiece }) {
    const image =
        piece.layout === "poemArtwork" ? piece.artwork : piece.featureImage;
    const imageUrl = image ? getSanityImageUrl(image) : undefined;
    const overlayStyle = {
        color: getColor(overlayColors, piece.overlayTextColor, "#FFFFFF"),
        textAlign: piece.overlayAlignment ?? "center",
    } as const;
    const overlayPosition =
        piece.overlayPosition === "top"
            ? "items-start pt-10 sm:pt-16"
            : piece.overlayPosition === "bottom"
              ? "items-end pb-10 sm:pb-16"
              : "items-center";

    return (
        <LiteratureShell backgroundColor={getColor(pageColors, piece.theme, "#FFF1C7")}>
            <main className="mx-auto min-h-[65vh] w-full max-w-[90rem] px-5 pb-20 pt-28 text-black sm:px-8 sm:pt-36 lg:px-12">
                <Link
                    href="/literature/poetry"
                    className="inline-block text-sm underline underline-offset-4 sm:text-base"
                >
                    Back to Poetry
                </Link>
                <header className="mx-auto mt-10 max-w-4xl text-center">
                    <h1 className="main-heading">{piece.title}</h1>
                    {piece.subtitle ? (
                        <p className="mt-3 text-lg leading-relaxed sm:text-xl">
                            {piece.subtitle}
                        </p>
                    ) : null}
                    <p className="mt-3 text-sm text-black/65">
                        {piece.author ? <span>{piece.author}</span> : null}
                        {piece.author && piece.publishedAt ? <span> · </span> : null}
                        <PublishedDate date={piece.publishedAt} />
                    </p>
                </header>

                {imageUrl && image ? (
                    <div className="relative mx-auto mt-10 aspect-[4/3] w-full max-w-5xl overflow-hidden sm:mt-14">
                        <SanityImage
                            image={image}
                            sizes="(max-width: 1024px) 100vw, 1024px"
                        />
                        {piece.overlayText ? (
                            <div
                                className={`absolute inset-0 flex justify-center px-6 ${overlayPosition}`}
                                style={overlayStyle}
                            >
                                <p className="whitespace-pre-line font-helonik text-2xl font-bold leading-tight drop-shadow sm:text-4xl lg:text-5xl">
                                    {piece.overlayText}
                                </p>
                            </div>
                        ) : null}
                    </div>
                ) : null}

                {piece.poemText ? (
                    <section
                        className="mx-auto mt-12 max-w-3xl"
                        style={{ textAlign: piece.poemAlignment ?? "center" }}
                    >
                        <p className="whitespace-pre-line font-penman text-xl leading-relaxed sm:text-2xl lg:text-3xl">
                            {piece.poemText}
                        </p>
                    </section>
                ) : null}
            </main>
        </LiteratureShell>
    );
}

function ArticlePage({ piece }: { piece: LiteraturePiece }) {
    const headerImageUrl = piece.headerImage
        ? getSanityImageUrl(piece.headerImage, 1800)
        : undefined;
    const featureImageUrl = piece.featureImage
        ? getSanityImageUrl(piece.featureImage, 1600)
        : undefined;
    const textColor = piece.headerTextColor === "white" ? "#FFFFFF" : "#000000";

    return (
        <LiteratureShell backgroundColor={getColor(pageColors, piece.theme, "#FFF1C7")}>
            <main className="min-h-[65vh] pb-20 pt-20 text-black sm:pt-24">
                <header
                    className="relative isolate flex min-h-72 items-center justify-center overflow-hidden px-5 py-16 sm:min-h-96 sm:px-8 sm:py-24"
                    style={{
                        backgroundColor: getColor(
                            headerColors,
                            piece.headerBackground,
                            "#FFF1C7",
                        ),
                        color: textColor,
                    }}
                >
                    {headerImageUrl && piece.headerImage ? (
                        <>
                            <div className="absolute inset-0 -z-10">
                                <SanityImage
                                    image={piece.headerImage}
                                    sizes="100vw"
                                />
                            </div>
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 -z-10 bg-black/35"
                            />
                        </>
                    ) : null}
                    <div className="w-full max-w-5xl text-center">
                        <Link
                            href="/literature/articles"
                            className="mb-6 inline-block text-sm underline underline-offset-4 sm:text-base"
                        >
                            Back to Articles
                        </Link>
                        <h1 className="main-heading">{piece.title}</h1>
                        {piece.subtitle ? (
                            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed sm:text-xl">
                                {piece.subtitle}
                            </p>
                        ) : null}
                        <p className="mt-4 text-sm">
                            {piece.author ? <span>{piece.author}</span> : null}
                            {piece.author && piece.publishedAt ? <span> · </span> : null}
                            <PublishedDate date={piece.publishedAt} />
                        </p>
                    </div>
                </header>

                {featureImageUrl && piece.featureImage ? (
                    <figure className="relative mx-auto mt-12 aspect-[4/3] w-[calc(100%-2.5rem)] max-w-5xl overflow-hidden sm:mt-16 sm:w-[calc(100%-4rem)]">
                        <SanityImage
                            image={piece.featureImage}
                            sizes="(max-width: 1024px) 100vw, 1024px"
                        />
                    </figure>
                ) : null}

                <article className="mx-auto mt-10 max-w-4xl px-5 sm:mt-14 sm:px-8">
                    {piece.articleSections?.map((section) => (
                        <ArticleSection key={section._key} section={section} />
                    ))}
                </article>
            </main>
        </LiteratureShell>
    );
}

export function LiteraturePieceView({ piece }: { piece: LiteraturePiece }) {
    return piece.layout === "article" ? (
        <ArticlePage piece={piece} />
    ) : (
        <PoemPage piece={piece} />
    );
}
