import { defineField, defineType } from "sanity";

export default defineType({
  name: "parameters",
  title: "Paramètres",
  type: "object",
  fields: [
    defineField({
      name: "key",
      title: "Clé",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "value",
      title: "Valeur",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
    }),
  ],
  preview: {
    select: {
      title: "key",
      subtitle: "value",
    },
  },
});
