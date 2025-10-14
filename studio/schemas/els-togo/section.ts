import { defineField, defineType } from "sanity";

export default defineType({
  name: "section",
  title: "Section",
  type: "document",
  fields: [
    defineField({
      name: "sectionName",
      title: "Section Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "sectionLang",
      title: "Language",
      type: "string",
      options: {
        list: [
          { title: "French", value: "fr" },
          { title: "English", value: "en" },
          { title: "Togolese", value: "tg" },
        ],
      },
      initialValue: "fr",
    }),
    defineField({
      name: "sectionVersion",
      title: "Version",
      type: "string",
      initialValue: "1.0",
    }),
    defineField({
      name: "sectionPretitle",
      title: "Pre-title",
      type: "string",
    }),
    defineField({
      name: "sectionTitle",
      title: "Section Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "sectionText",
      title: "Section Text",
      type: "array",
      of: [
        { type: "block" },
      ],
    }),
    defineField({
      name: "css",
      title: "Custom CSS",
      type: "text",
      rows: 4,
      description: "Custom CSS styles for this section",
    }),
    defineField({
      name: "isActive",
      title: "Active",
      type: "boolean",
      initialValue: true,
      description: "Whether this section is currently active",
    }),
  ],
  preview: {
    select: {
      title: "sectionTitle",
      subtitle: "sectionName",
      lang: "sectionLang",
    },
    prepare({ title, subtitle, lang }) {
      return {
        title: title || "Untitled Section",
        subtitle: `${subtitle} (${lang})`,
      };
    },
  },
});
