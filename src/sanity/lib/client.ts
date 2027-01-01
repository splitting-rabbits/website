import { createClient, groq } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";
import type {
    FilmographyArticle,
    FilmographyEntry,
    LiteratureCategory,
    LiteratureImage,
    LiteraturePiece,
} from "./types";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

export const isSanityConfigured = Boolean(projectId && dataset);

const sanityClient =
    projectId && dataset
        ? createClient({
              projectId,
              dataset,
              apiVersion: "2025-02-19",
              useCdn: true,
              perspective: "published",
          })
        : null;

const imageBuilder =
    projectId && dataset
        ? createImageUrlBuilder({
              projectId,
              dataset,
          })
        : null;

export function getSanityImageUrl(
    image: LiteratureImage | null | undefined,
    width = 1600,
): string | undefined {
    if (!image || !imageBuilder) return undefined;

    return imageBuilder.image(image).width(width).auto("format").url();
}

const literatureFields = groq`
    _id,
    title,
    "slug": slug.current,
    category,
    layout,
    author,
    publishedAt,
    subtitle,
    theme,
    headerBackground,
    headerTextColor,
    headerImage{_type, asset, alt, crop, hotspot, "dimensions": asset->metadata.dimensions{width, height}},
    artwork{_type, asset, alt, crop, hotspot, "dimensions": asset->metadata.dimensions{width, height}},
    featureImage{_type, asset, alt, crop, hotspot, "dimensions": asset->metadata.dimensions{width, height}},
    poemText,
    poemAlignment,
    overlayText,
    overlayAlignment,
    overlayPosition,
    overlayTextColor,
    articleSections[]{
        _key,
        heading,
        text,
        image{_type, asset, alt, crop, hotspot, "dimensions": asset->metadata.dimensions{width, height}},
        caption,
        imagePlacement
    }
`;

const filmographyArticleFields = groq`
    _id,
    title,
    "slug": slug.current,
    author,
    publishedAt,
    subtitle,
    theme,
    headerBackground,
    headerTextColor,
    headerImage{_type, asset, alt, crop, hotspot, "dimensions": asset->metadata.dimensions{width, height}},
    featureImage{_type, asset, alt, crop, hotspot, "dimensions": asset->metadata.dimensions{width, height}},
    articleSections[]{
        _key,
        heading,
        text,
        image{_type, asset, alt, crop, hotspot, "dimensions": asset->metadata.dimensions{width, height}},
        caption,
        imagePlacement
    }
`;

const filmographyEntryFields = groq`
    _id,
    title,
    thumbnail{_type, asset, alt, crop, hotspot, "dimensions": asset->metadata.dimensions{width, height}},
    youtubeUrl,
    caption
`;

const literatureListQuery = groq`
    *[
        _type == "literaturePiece" &&
        defined(slug.current) &&
        (!defined($category) || category == $category)
    ] | order(coalesce(displayOrder, 999999) asc, publishedAt desc, title asc) {
        ${literatureFields}
    }
`;

const literaturePieceQuery = groq`
    *[
        _type == "literaturePiece" &&
        category == $category &&
        slug.current == $slug
    ][0] {
        ${literatureFields}
    }
`;

const filmographyArticlesQuery = groq`
    *[
        _type == "filmographyArticle" &&
        defined(slug.current)
    ] | order(publishedAt desc, title asc) {
        ${filmographyArticleFields}
    }
`;

const filmographyEntriesQuery = groq`
    *[
        _type == "filmographyEntry" &&
        defined(title) &&
        defined(thumbnail.asset) &&
        defined(youtubeUrl) &&
        defined(caption)
    ] | order(_createdAt desc) {
        ${filmographyEntryFields}
    }
`;

const filmographyArticleQuery = groq`
    *[
        _type == "filmographyArticle" &&
        slug.current == $slug
    ][0] {
        ${filmographyArticleFields}
    }
`;

export async function getLiteraturePieces(
    category?: LiteratureCategory,
): Promise<LiteraturePiece[]> {
    if (!sanityClient) return [];

    return sanityClient.fetch<LiteraturePiece[]>(
        literatureListQuery,
        { category: category ?? null },
        { next: { revalidate: 60 } },
    );
}

export async function getLiteraturePiece(
    category: LiteratureCategory,
    slug: string,
): Promise<LiteraturePiece | null> {
    if (!sanityClient) return null;

    return sanityClient.fetch<LiteraturePiece | null>(
        literaturePieceQuery,
        { category, slug },
        { next: { revalidate: 60 } },
    );
}

export async function getFilmographyArticles(): Promise<FilmographyArticle[]> {
    if (!sanityClient) return [];

    return sanityClient.fetch<FilmographyArticle[]>(
        filmographyArticlesQuery,
        {},
        { next: { revalidate: 60 } },
    );
}

export async function getFilmographyEntries(): Promise<FilmographyEntry[]> {
    if (!sanityClient) return [];

    return sanityClient.fetch<FilmographyEntry[]>(
        filmographyEntriesQuery,
        {},
        { next: { revalidate: 60 } },
    );
}

export async function getFilmographyArticle(
    slug: string,
): Promise<FilmographyArticle | null> {
    if (!sanityClient) return null;

    return sanityClient.fetch<FilmographyArticle | null>(
        filmographyArticleQuery,
        { slug },
        { next: { revalidate: 60 } },
    );
}
