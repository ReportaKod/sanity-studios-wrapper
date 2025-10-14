import { defineField, defineType } from "sanity";

export default defineType({
  name: "header",
  title: "En-tête",
  type: "document",
  fields: [
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      options: {
        hotspot: true,
        aiAssist: {
          imageDescriptionField: "alt",
        },
      },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Texte alternatif",
          description: "Important pour l'accessibilité et le SEO.",
        },
      ],
    }),
    defineField({
      name: "navigation",
      title: "Navigation",
      type: "array",
      of: [
        {
          type: "object",
          name: "navItem",
          title: "Élément de navigation",
          fields: [
            {
              name: "label",
              title: "Label",
              type: "string",
            },
            {
              name: "url",
              title: "URL",
              type: "string",
            },
            {
              name: "external",
              title: "Lien externe",
              type: "boolean",
              initialValue: false,
            },
          ],
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "En-tête",
      };
    },
  },
});
