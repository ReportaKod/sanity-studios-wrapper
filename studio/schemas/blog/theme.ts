import { defineField, defineType } from "sanity";

export default defineType({
  name: "theme",
  title: "Thème",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Titre du thème",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
    }),
    defineField({
      name: "color",
      title: "Couleur principale",
      type: "string",
      options: {
        list: [
          { title: "Vert", value: "green" },
          { title: "Bleu", value: "blue" },
          { title: "Rouge", value: "red" },
          { title: "Violet", value: "purple" },
          { title: "Orange", value: "orange" },
        ],
      },
    }),
  ],
});
