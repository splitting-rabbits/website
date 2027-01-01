import type { SanityImageObject } from "@sanity/image-url";
import type { PortableTextBlock } from "@portabletext/react";

export type LiteratureCategory = "poetry" | "articles";

export type LiteratureImage = SanityImageObject & {
    alt?: string;
    dimensions?: {
        width: number;
        height: number;
    };
};

export type LiteratureSection = {
    _key: string;
    heading?: string;
    text?: PortableTextBlock[];
    image?: LiteratureImage;
    caption?: string;
    imagePlacement?: "above" | "below" | "left" | "right";
};

export type LiteraturePiece = {
    _id: string;
    title: string;
    slug: string;
    category: LiteratureCategory;
    layout: "poemText" | "poemArtwork" | "poemPhoto" | "article";
    author?: string;
    publishedAt?: string;
    subtitle?: string;
    theme?: string;
    headerBackground?: string;
    headerTextColor?: "black" | "white";
    headerImage?: LiteratureImage;
    artwork?: LiteratureImage;
    featureImage?: LiteratureImage;
    poemText?: string;
    poemAlignment?: "left" | "center" | "right";
    overlayText?: string;
    overlayAlignment?: "left" | "center" | "right";
    overlayPosition?: "top" | "center" | "bottom";
    overlayTextColor?: "black" | "white" | "blue" | "orange";
    articleSections?: LiteratureSection[];
};

export type LiteratureArticleContent = Pick<
    LiteraturePiece,
    | "title"
    | "author"
    | "publishedAt"
    | "subtitle"
    | "theme"
    | "headerBackground"
    | "headerTextColor"
    | "headerImage"
    | "featureImage"
    | "articleSections"
>;

export type FilmographyArticle = LiteratureArticleContent & {
    _id: string;
    slug: string;
};

export type FilmographyEntry = {
    _id: string;
    title: string;
    thumbnail: LiteratureImage;
    youtubeUrl: string;
    caption: string;
};
