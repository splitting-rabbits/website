import { defineArrayMember, defineField, defineType } from "sanity";

const imageField = (name: string, title: string) =>
    defineField({
        name,
        title,
        type: "image",
        options: { hotspot: true },
        fields: [
            defineField({
                name: "alt",
                title: "Describe the image for accessibility",
                type: "string",
                description: "A short description of what readers see in the image.",
                validation: (rule) => rule.required(),
            }),
        ],
    });

export const filmographyArticle = defineType({
    name: "filmographyArticle",
    title: "Filmography article",
    type: "document",
    groups: [
        { name: "details", title: "Details", default: true },
        { name: "design", title: "Design" },
        { name: "writing", title: "Writing" },
    ],
    initialValue: {
        author: "Jordan Storm",
        theme: "butter",
        headerBackground: "butter",
        headerTextColor: "black",
    },
    fields: [
        defineField({
            name: "title",
            title: "Title",
            type: "string",
            group: "details",
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "slug",
            title: "Page address",
            type: "slug",
            group: "details",
            description: "Select Generate after entering the title.",
            options: { source: "title", maxLength: 96 },
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "author",
            title: "Author",
            type: "string",
            group: "details",
        }),
        defineField({
            name: "publishedAt",
            title: "Publication date",
            type: "date",
            group: "details",
        }),
        defineField({
            name: "subtitle",
            title: "Subtitle",
            type: "string",
            group: "details",
            description: "Optional subheading shown beneath the title.",
        }),
        defineField({
            name: "theme",
            title: "Page background",
            type: "string",
            group: "design",
            options: {
                list: [
                    { title: "Butter yellow (#FFF1C7)", value: "butter" },
                    { title: "Soft peach (#FFE1C4)", value: "peach" },
                    { title: "Fresh green (#B3DD4D)", value: "lime" },
                    { title: "Soft white (#EDEDED)", value: "paper" },
                    { title: "Blush pink (#DFC0C6)", value: "blush" },
                ],
                layout: "radio",
            },
            initialValue: "butter",
        }),
        defineField({
            name: "headerBackground",
            title: "Header background",
            type: "string",
            group: "design",
            description: "Optional color behind the title and metadata.",
            options: {
                list: [
                    { title: "Butter yellow", value: "butter" },
                    { title: "Soft peach", value: "peach" },
                    { title: "Fresh green", value: "lime" },
                    { title: "Soft white", value: "paper" },
                    { title: "Blush pink", value: "blush" },
                    { title: "Blue", value: "blue" },
                    { title: "Orange", value: "orange" },
                ],
                layout: "radio",
            },
        }),
        defineField({
            name: "headerTextColor",
            title: "Header text color",
            type: "string",
            group: "design",
            options: {
                list: [
                    { title: "Black", value: "black" },
                    { title: "White", value: "white" },
                ],
                layout: "radio",
            },
            initialValue: "black",
        }),
        imageField("headerImage", "Header image (optional)"),
        imageField("featureImage", "Feature image (optional)"),
        defineField({
            name: "articleSections",
            title: "Article sections",
            type: "array",
            of: [defineArrayMember({ type: "literatureSection" })],
            group: "writing",
            description: "Add text and optional inline images in the order they should appear.",
            validation: (rule) =>
                rule.min(1).error("Add at least one article section."),
        }),
    ],
    preview: {
        select: { title: "title", subtitle: "subtitle" },
        prepare: ({ title, subtitle }) => ({
            title: title || "Untitled filmography article",
            subtitle: subtitle || "Filmography article",
        }),
    },
});
