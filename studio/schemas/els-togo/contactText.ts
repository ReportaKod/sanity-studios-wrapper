import { defineField, defineType } from "sanity";

export default defineType({
  name: "contactText",
  title: "Contact Text",
  type: "document",
  fields: [
    defineField({
      name: "contactType",
      title: "Contact Type",
      type: "string",
      validation: (rule) => rule.required(),
      options: {
        list: [
          { title: "Phone", value: "phone" },
          { title: "Email", value: "email" },
          { title: "Address", value: "address" },
          { title: "Hours", value: "hours" },
          { title: "Social Media", value: "social" },
          { title: "Other", value: "other" },
        ],
      },
    }),
    defineField({
      name: "contactValue",
      title: "Contact Value",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "contactLabel",
      title: "Contact Label",
      type: "string",
      description: "Display label for this contact information",
    }),
    defineField({
      name: "contactDescription",
      title: "Description",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "isPrimary",
      title: "Primary Contact",
      type: "boolean",
      initialValue: false,
      description: "Mark as primary contact method",
    }),
    defineField({
      name: "isActive",
      title: "Active",
      type: "boolean",
      initialValue: true,
      description: "Whether this contact info is currently active",
    }),
  ],
  preview: {
    select: {
      title: "contactType",
      subtitle: "contactValue",
      primary: "isPrimary",
    },
    prepare({ title, subtitle, primary }) {
      return {
        title: `${title}${primary ? " (Primary)" : ""}`,
        subtitle: subtitle,
      };
    },
  },
});
