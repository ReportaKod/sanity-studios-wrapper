import { defineField, defineType } from "sanity";

export default defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "projectTitle",
      title: "Project Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "projectDate",
      title: "Project Date",
      type: "date",
    }),
    defineField({
      name: "projectPlace",
      title: "Project Place",
      type: "string",
    }),
    defineField({
      name: "projectCategory",
      title: "Project Category",
      type: "string",
      options: {
        list: [
          { title: "Environment", value: "environment" },
          { title: "Education", value: "education" },
          { title: "Health", value: "health" },
          { title: "Tourism", value: "tourism" },
          { title: "Community Development", value: "community" },
          { title: "Infrastructure", value: "infrastructure" },
          { title: "Other", value: "other" },
        ],
      },
    }),
    defineField({
      name: "projectExtract",
      title: "Project Extract",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "projectTeaser",
      title: "Project Teaser",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "projectDescription",
      title: "Project Description",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "projectGoal",
      title: "Project Goal",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "projectMethod",
      title: "Project Method",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "projectResults",
      title: "Project Results",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "projectSingleUrl",
      title: "Project URL",
      type: "url",
    }),
    defineField({
      name: "projectImages",
      title: "Project Images",
      type: "array",
      of: [
        {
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
            {
              name: "caption",
              type: "string",
              title: "Caption",
            },
          ],
        },
      ],
    }),
    defineField({
      name: "projectPublishStatus",
      title: "Publish Status",
      type: "string",
      options: {
        list: [
          { title: "Draft", value: "draft" },
          { title: "Published", value: "published" },
          { title: "Archived", value: "archived" },
        ],
      },
      initialValue: "draft",
    }),
  ],
  preview: {
    select: {
      title: "projectTitle",
      subtitle: "projectCategory",
      media: "projectImages.0",
    },
    prepare({ title, subtitle, media }) {
      return {
        title: title || "Untitled Project",
        subtitle: subtitle ? `Category: ${subtitle}` : "No category",
        media: media,
      };
    },
  },
});
