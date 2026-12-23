import { defineField, defineType } from "sanity";

export const pageContent = defineType({
  name: "pageContent",
  title: "Page Content (Admissions & Volunteer)",
  type: "document",
  fields: [
    defineField({
      name: "pageTitle",
      title: "Page Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "introText",
      title: "Introduction Text",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "highlights",
      title: "Bullet Points / Key Items",
      type: "array",
      of: [{ type: "string" }],
      description: "Add or edit bullet points shown on this page.",
    }),
  ],
});