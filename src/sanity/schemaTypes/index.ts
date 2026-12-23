import { type SchemaTypeDefinition } from "sanity";
import { galleryItem } from "./galleryItem";
import { eventItem } from "./eventItem";
import { homePage } from "./homePage";
import { siteSettings } from "./siteSettings";
import { pageContent } from "./pageContent";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [homePage, siteSettings, pageContent, galleryItem, eventItem],
};