import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Sreerama Raksha Dashboard")
    .items([
      S.listItem()
        .title("Home Page & Quote of the Day")
        .id("homePage")
        .child(S.document().schemaType("homePage").documentId("homePage")),
      S.listItem()
        .title("Contact, Google Maps & Social Links")
        .id("siteSettings")
        .child(
          S.document().schemaType("siteSettings").documentId("siteSettings")
        ),
      S.divider(),
      S.listItem()
        .title("Admissions Page")
        .id("admissionsPage")
        .child(
          S.document().schemaType("pageContent").documentId("admissionsPage")
        ),
      S.listItem()
        .title("Volunteer Page")
        .id("volunteerPage")
        .child(
          S.document().schemaType("pageContent").documentId("volunteerPage")
        ),
      S.divider(),
      S.documentTypeListItem("galleryItem").title("Gallery Photos"),
      S.documentTypeListItem("eventItem").title("Events & Announcements"),
    ]);