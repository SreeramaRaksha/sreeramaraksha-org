import { defineField, defineType } from "sanity";

export const homePage = defineType({
  name: "homePage",
  title: "Home Page & Quote of the Day",
  type: "document",
  fields: [
    defineField({
      name: "promoBannerText",
      title: "Top Promo Banner Text",
      type: "string",
      description: "Shown in the purple bar at the top of the home page.",
      initialValue:
        "Make This New Year Meaningful: Sponsor a resident's monthly care or donate meals on a special occasion.",
    }),
    defineField({
      name: "quoteOfTheDay",
      title: "Quote of the Day (For Donors)",
      type: "text",
      rows: 2,
      description: "Update this daily to inspire donors about the importance of helping.",
    }),
    defineField({
      name: "quoteAuthor",
      title: "Quote Author (Optional)",
      type: "string",
      description: "e.g., Mother Teresa, Swami Vivekananda, or Sreerama Raksha Trust",
    }),
    defineField({
      name: "heroSubtitle",
      title: "Hero Subtitle",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "residentsCount",
      title: "Residents Cared For (Stat Card)",
      type: "string",
      initialValue: "20–30+",
    }),
    defineField({
      name: "aboutStory",
      title: "Our Story & Mission Paragraph",
      type: "text",
      rows: 4,
    }),
  ],
});