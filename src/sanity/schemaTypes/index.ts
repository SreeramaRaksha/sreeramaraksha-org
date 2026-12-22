import { type SchemaTypeDefinition } from "sanity";
import { galleryItem } from "./galleryItem";
import { eventItem } from "./eventItem";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [galleryItem, eventItem],
};