import { defineField, defineType } from "sanity";

export default defineType({
  name: "cardContent",
  title: "Card Content",
  type: "document",
  fields: [
    defineField({
      name: "cardTitle",
      title: "Card Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "cardSubtitle",
      title: "Card Subtitle",
      type: "string",
    }),
    defineField({
      name: "cardDescription",
      title: "Card Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "cardImage",
      title: "Card Image",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alternative Text",
        },
      ],
    }),
    defineField({
      name: "cardLink",
      title: "Card Link",
      type: "object",
      fields: [
        {
          name: "url",
          type: "url",
          title: "URL",
        },
        {
          name: "text",
          type: "string",
          title: "Link Text",
        },
        {
          name: "openInNewTab",
          type: "boolean",
          title: "Open in New Tab",
          initialValue: false,
        },
      ],
      options: {
        collapsible: true,
        collapsed: true,
      },
    }),
    defineField({
      name: "cardCategory",
      title: "Card Category",
      type: "string",
      options: {
        list: [
          { title: "Project", value: "project" },
          { title: "Activity", value: "activity" },
          { title: "Event", value: "event" },
          { title: "News", value: "news" },
          { title: "Achievement", value: "achievement" },
          { title: "Partnership", value: "partnership" },
          { title: "Other", value: "other" },
        ],
      },
    }),
    defineField({
      name: "cardOrder",
      title: "Display Order",
      type: "number",
      initialValue: 0,
      description: "Order in which cards are displayed (lower numbers first)",
    }),
    defineField({
      name: "isActive",
      title: "Active",
      type: "boolean",
      initialValue: true,
      description: "Whether this card is currently displayed",
    }),
  ],
  preview: {
    select: {
      title: "cardTitle",
      subtitle: "cardSubtitle",
      media: "cardImage",
      category: "cardCategory",
    },
    prepare({ title, subtitle, media, category }) {
      return {
        title: title || "Untitled Card",
        subtitle: `${subtitle || ""} ${category ? `(${category})` : ""}`.trim(),
        media: media,
      };
    },
  },
});
