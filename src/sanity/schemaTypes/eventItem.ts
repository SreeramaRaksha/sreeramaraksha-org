import { defineField, defineType } from "sanity";

export const eventItem = defineType({
  name: "eventItem",
  title: "Events & Announcements",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Event / Announcement Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "date",
      title: "Event Date",
      type: "date",
    }),
    defineField({
      name: "description",
      title: "Details",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "isFeatured",
      title: "Show in Top Promo Banner?",
      type: "boolean",
      initialValue: false,
    }),
  ],
});