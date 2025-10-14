import { defineField, defineType } from "sanity";

// Simple test schema to verify connection
export default defineType({
  name: "testPost",
  title: "Test Post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "content",
      title: "Content",
      type: "text",
    }),
  ],
  preview: {
    select: {
      title: "title",
    },
    prepare({ title }) {
      return { title: title || "Untitled" };
    },
  },
});
