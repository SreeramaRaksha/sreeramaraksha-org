import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Contact, Google Maps & Social Links",
  type: "document",
  fields: [
    defineField({
      name: "googleMapsEmbedUrl",
      title: "Google Maps Embed URL",
      type: "url",
      description:
        "In Google Maps → click Share → Embed a map → copy ONLY the https://www.google.com/maps/embed?... URL.",
    }),
    defineField({
      name: "googleMapsDirectionsUrl",
      title: "Google Maps Share Link (for Directions Button)",
      type: "url",
    }),
    defineField({
      name: "facebookUrl",
      title: "Facebook Page URL",
      type: "url",
    }),
    defineField({
      name: "instagramUrl",
      title: "Instagram Profile URL",
      type: "url",
    }),
    defineField({
      name: "linkedinUrl",
      title: "LinkedIn Page URL",
      type: "url",
    }),
    defineField({
      name: "phoneNumbers",
      title: "Phone Numbers",
      type: "string",
      initialValue: "7075593527 / 9989993527",
    }),
    defineField({
      name: "whatsappNumber",
      title: "WhatsApp Number (with 91, no spaces)",
      type: "string",
      initialValue: "917075593527",
    }),
    defineField({
      name: "email",
      title: "Contact Email",
      type: "string",
      initialValue: "sreeramaraksha2025@gmail.com",
    }),
    defineField({
      name: "address",
      title: "Full Address",
      type: "text",
      rows: 3,
      initialValue:
        "No. 11-2/86, Plot No. 55, TPS Colony Main Road, RTC Colony, Near Godumakunta Common, 60 Ft. Road Beside Hanuman Temple, Rampally, Hyderabad – 501301",
    }),
    defineField({
      name: "upiId",
      title: "UPI ID",
      type: "string",
      initialValue: "sreeramaraksha@cnrb",
    }),
  ],
});