import Image from "next/image";
import {
    PortableText,
    type PortableTextComponents,
} from "@portabletext/react";
import { getSanityImageUrl } from "@/sanity/lib/client";
import type {
    LiteratureArticleContent,
    LiteratureImage,
    LiteraturePiece,
    LiteratureSection,
} from "@/sanity/lib/types";
import { LiteratureShell } from "./LiteratureShell";
import { ResponsivePoemText } from "./ResponsivePoemText";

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

const maxLiteratureImageWidth = 1150;

const textComponents: PortableTextComponents = {
    block: {
        normal: ({ children }) => (
            <p className="mb-5 text-[20px] leading-[1.75] last:mb-0">{children}</p>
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
                month: "long",
                year: "numeric",
                timeZone: "UTC",
            })}
        </time>
    );
}

function PieceMetadata({
    piece,
    className = "",
    dateColor = "#69B3E7",
}: {
    piece: Pick<LiteraturePiece, "author" | "publishedAt">;
    className?: string;
    dateColor?: string;
}) {
    if (!piece.author && !piece.publishedAt) return null;

    return (
        <div className={`flex flex-col gap-1 text-[20px] leading-[1.5] ${className}`}>
            {piece.author ? <p>by {piece.author}</p> : null}
            {piece.publishedAt ? (
                <p style={{ color: dateColor }}>
                    written <PublishedDate date={piece.publishedAt} />
                </p>
            ) : null}
        </div>
    );
}

function PieceHeading({
    piece,
    className = "",
    metadataColor,
}: {
    piece: Pick<
        LiteraturePiece,
        "title" | "subtitle" | "author" | "publishedAt"
    >;
    className?: string;
    metadataColor?: string;
}) {
    return (
        <header className={className}>
            <h1 className="font-helonik text-[clamp(2.5rem,4.444vw,4rem)] font-bold leading-[1.1] tracking-[-1.28px]">
                {piece.title}
            </h1>
            {piece.subtitle ? (
                <p className="mt-2 text-[20px] leading-[1.5]">{piece.subtitle}</p>
            ) : null}
            <PieceMetadata
                piece={piece}
                className="mt-1.5"
                dateColor={metadataColor}
            />
        </header>
    );
}

function SanityImage({
    image,
    className,
    sizes,
    loading,
    width,
}: {
    image: LiteratureImage;
    className?: string;
    sizes: string;
    loading?: "eager" | "lazy";
    width?: number;
}) {
    const src = getSanityImageUrl(
        image,
        width ?? image.dimensions?.width ?? 1600,
    );
    if (!src) return null;

    return (
        <Image
            src={src}
            alt={image.alt ?? ""}
            fill
            sizes={sizes}
            className={className ?? "object-cover"}
            loading={loading}
        />
    );
}

function getImageDisplayWidth(image: LiteratureImage) {
    return Math.min(
        image.dimensions?.width ?? maxLiteratureImageWidth,
        maxLiteratureImageWidth,
    );
}

function getImageAspectRatio(image: LiteratureImage | undefined) {
    return image?.dimensions
        ? `${image.dimensions.width} / ${image.dimensions.height}`
        : "16 / 9";
}

function ArticleSection({ section }: { section: LiteratureSection }) {
    const placement = section.imagePlacement ?? "above";
    const imageUrl = section.image
        ? getSanityImageUrl(section.image, getImageDisplayWidth(section.image))
        : undefined;
    const image = imageUrl && section.image ? (
        <figure
            className="mx-auto min-w-0"
            style={{ maxWidth: getImageDisplayWidth(section.image) }}
        >
            <div
                className="relative overflow-hidden"
                style={{ aspectRatio: getImageAspectRatio(section.image) }}
            >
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
    const isArtworkPage = piece.layout === "poemArtwork";
    const image =
        isArtworkPage ? piece.artwork : piece.featureImage;
    const imageUrl = image
        ? getSanityImageUrl(image, getImageDisplayWidth(image))
        : undefined;
    const overlayStyle = {
        color: isArtworkPage
            ? "#FFF1C7"
            : getColor(overlayColors, piece.overlayTextColor, "#FFFFFF"),
        textAlign: isArtworkPage
            ? "left"
            : piece.overlayAlignment ?? "center",
    } as const;
    const overlayPosition =
        piece.overlayPosition === "top"
            ? "items-start pt-10 sm:pt-16"
            : piece.overlayPosition === "bottom"
              ? "items-end pb-10 sm:pb-16"
              : "items-center";

    return (
        <LiteratureShell
            backgroundColor={getColor(pageColors, piece.theme, "#FFF1C7")}
            headerColor={isArtworkPage ? "light" : "dark"}
        >
            <main
                className={`min-h-[65vh] text-black ${
                    isArtworkPage
                        ? ""
                        : "pb-20 pt-[clamp(8rem,10.7vw,9.625rem)]"
                }`}
            >
                {(!isArtworkPage || !imageUrl || !image) && (
                    <PieceHeading
                        piece={piece}
                        className="mx-auto w-[calc(100%-3rem)] max-w-[1279px]"
                    />
                )}

                {imageUrl && image ? (
                    <figure
                        className={
                            isArtworkPage
                                ? "relative aspect-[3/2] min-h-[42rem] w-full overflow-hidden sm:min-h-[44rem] xl:min-h-0"
                                : "relative mx-auto mt-6 w-[calc(100%-3rem)] max-w-[1279px] overflow-hidden"
                        }
                        style={
                            isArtworkPage
                                ? { aspectRatio: getImageAspectRatio(image) }
                                : {
                                      aspectRatio: getImageAspectRatio(image),
                                      maxWidth: getImageDisplayWidth(image),
                                  }
                        }
                    >
                        <SanityImage
                            image={image}
                            sizes={
                                isArtworkPage
                                    ? "100vw"
                                    : `(max-width: ${getImageDisplayWidth(image)}px) calc(100vw - 3rem), ${getImageDisplayWidth(image)}px`
                            }
                            loading="eager"
                            width={getImageDisplayWidth(image)}
                        />
                        {isArtworkPage ? (
                            <PieceHeading
                                piece={piece}
                                metadataColor="#FFF1C7"
                                className="absolute left-[clamp(1.5rem,5.38vw,5.0625rem)] top-[clamp(6rem,10.2vw,9.625rem)] z-10 w-[calc(100%-3rem)] max-w-[24rem] text-[#FFF1C7]"
                            />
                        ) : null}
                        {piece.overlayText ? (
                            <div
                                className={
                                    isArtworkPage
                                        ? "absolute bottom-[4%] left-[20%] top-[31.8%] flex w-[min(75vw,24rem)] items-start sm:w-[min(50vw,24rem)]"
                                        : `absolute inset-0 flex justify-center px-6 ${overlayPosition}`
                                }
                                style={overlayStyle}
                            >
                                <ResponsivePoemText
                                    className={`w-full whitespace-pre-line text-[20px] drop-shadow ${
                                        isArtworkPage
                                            ? "leading-[1.4] sm:leading-[1.75]"
                                            : "leading-[1.75]"
                                    }`}
                                    text={piece.overlayText}
                                    textAlign={isArtworkPage ? "left" : piece.overlayAlignment ?? "center"}
                                    fitToParentHeight
                                    outlined={isArtworkPage}
                                />
                            </div>
                        ) : null}
                    </figure>
                ) : null}

                {!isArtworkPage && piece.poemText ? (
                    <section
                        className={`mx-auto w-[calc(100%-3rem)] max-w-[1279px] ${
                            image ? "mt-[72px]" : "mt-12"
                        }`}
                    >
                        <div className="md:ml-[16.4%] md:w-[83.6%]">
                            {image ? (
                                <>
                                    <p className="text-[20px] leading-[1.5]">
                                        <em>
                                            <strong>{piece.title}</strong>
                                        </em>{" "}
                                        (Transcription)
                                    </p>
                                    <PieceMetadata piece={piece} className="mt-1" />
                                </>
                            ) : null}
                            <ResponsivePoemText
                                className={`whitespace-pre text-[20px] leading-[1.75] ${
                                    image ? "mt-8" : ""
                                }`}
                                text={piece.poemText}
                                textAlign={
                                    image ? "left" : piece.poemAlignment ?? "left"
                                }
                            />
                        </div>
                    </section>
                ) : null}
            </main>
        </LiteratureShell>
    );
}

export function ArticlePage({ piece }: { piece: LiteratureArticleContent }) {
    const headerImageUrl = piece.headerImage
        ? getSanityImageUrl(piece.headerImage, 1800)
        : undefined;
    const featureImageUrl = piece.featureImage
        ? getSanityImageUrl(piece.featureImage, getImageDisplayWidth(piece.featureImage))
        : undefined;
    const textColor = piece.headerTextColor === "white" ? "#FFFFFF" : "#000000";

    return (
        <LiteratureShell
            backgroundColor={getColor(pageColors, piece.theme, "#FFF1C7")}
            headerColor={piece.headerTextColor === "white" ? "light" : "dark"}
        >
            <main className="min-h-[65vh] pb-20 text-black">
                <header
                    className="relative isolate overflow-hidden px-6 pb-10 pt-[clamp(8rem,10.7vw,9.625rem)]"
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
                    <PieceHeading
                        piece={piece}
                        className="relative mx-auto w-full max-w-[1279px]"
                    />
                </header>

                {featureImageUrl && piece.featureImage ? (
                    <figure
                        className="relative mx-auto mt-8 w-[calc(100%-3rem)] max-w-[1279px] overflow-hidden"
                        style={{
                            aspectRatio: getImageAspectRatio(piece.featureImage),
                            maxWidth: getImageDisplayWidth(piece.featureImage),
                        }}
                    >
                        <SanityImage
                            image={piece.featureImage}
                            sizes={`(max-width: ${getImageDisplayWidth(piece.featureImage)}px) calc(100vw - 3rem), ${getImageDisplayWidth(piece.featureImage)}px`}
                            width={getImageDisplayWidth(piece.featureImage)}
                        />
                    </figure>
                ) : null}

                <article className="mx-auto mt-[72px] w-[calc(100%-3rem)] max-w-[1279px]">
                    <div className="md:ml-[16.4%] md:w-[83.6%]">
                        {piece.articleSections?.map((section) => (
                            <ArticleSection key={section._key} section={section} />
                        ))}
                    </div>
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
