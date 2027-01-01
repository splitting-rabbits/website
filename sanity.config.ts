"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import {
    filmographyArticle,
    literaturePiece,
    literatureSection,
} from "./src/sanity/schemaTypes";

export default defineConfig({
    name: "splitting-rabbits",
    title: "Splitting Rabbits Content",
    basePath: "/studio",
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
    plugins: [structureTool()],
    schema: {
        types: [literaturePiece, literatureSection, filmographyArticle],
        templates: (previous) => [
            ...previous.filter(
                (template) =>
                    template.id !== "literaturePiece" &&
                    template.id !== "filmographyArticle",
            ),
            {
                id: "poetry",
                title: "Poem",
                schemaType: "literaturePiece",
                value: { category: "poetry", layout: "poemText" },
            },
            {
                id: "article",
                title: "Article",
                schemaType: "literaturePiece",
                value: { category: "articles", layout: "article" },
            },
            {
                id: "filmographyArticle",
                title: "Filmography article",
                schemaType: "filmographyArticle",
                value: {},
            },
        ],
    },
});
