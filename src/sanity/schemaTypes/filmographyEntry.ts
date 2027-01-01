import { defineField, defineType } from "sanity";

export const filmographyEntry = defineType({
    name: "filmographyEntry",
    title: "Filmography entry",
    type: "document",
    fields: [
        defineField({
            name: "title",
            title: "Title",
            type: "string",
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "thumbnail",
            title: "Thumbnail image",
            type: "image",
            options: { hotspot: true },
            fields: [
                defineField({
                    name: "alt",
                    title: "Describe the image for accessibility",
                    type: "string",
                    validation: (rule) => rule.required(),
                }),
            ],
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "youtubeUrl",
            title: "YouTube video URL",
            type: "url",
            validation: (rule) =>
                rule
                    .required()
                    .uri({ scheme: ["https"] })
                    .custom((value) => {
                        if (!value) return true;

                        try {
                            const hostname = new URL(value).hostname.toLowerCase();
                            return ["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"].includes(
                                hostname,
                            ) || "Enter a YouTube video URL.";
                        } catch {
                            return "Enter a valid YouTube video URL.";
                        }
                    }),
        }),
        defineField({
            name: "caption",
            title: "Caption",
            type: "text",
            rows: 3,
            validation: (rule) => rule.required(),
        }),
    ],
    preview: {
        select: {
            title: "title",
            subtitle: "caption",
            media: "thumbnail",
        },
        prepare: ({ title, subtitle, media }) => ({
            title: title || "Untitled filmography entry",
            subtitle,
            media,
        }),
    },
});
