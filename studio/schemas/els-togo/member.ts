import { defineField, defineType } from "sanity";

export default defineType({
  name: "member",
  title: "Team Member",
  type: "document",
  fields: [
    defineField({
      name: "nom",
      title: "Last Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "prenom",
      title: "First Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      validation: (rule) => rule.email().required(),
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      validation: (rule) => rule.required(),
      options: {
        list: [
          { title: "President", value: "president" },
          { title: "Vice President", value: "vice-president" },
          { title: "Secretary", value: "secretary" },
          { title: "Treasurer", value: "treasurer" },
          { title: "Project Manager", value: "project-manager" },
          { title: "Volunteer", value: "volunteer" },
          { title: "Coordinator", value: "coordinator" },
          { title: "Other", value: "other" },
        ],
      },
    }),
    defineField({
      name: "img",
      title: "Profile Image",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alternative Text",
          description: "Important for accessibility",
        },
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "bio",
      title: "Biography",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "specialties",
      title: "Specialties",
      type: "array",
      of: [{ type: "string" }],
      options: {
        layout: "tags",
      },
    }),
    defineField({
      name: "isActive",
      title: "Active Member",
      type: "boolean",
      initialValue: true,
      description: "Whether this member is currently active",
    }),
  ],
  preview: {
    select: {
      title: "prenom",
      subtitle: "nom",
      role: "role",
      media: "img",
    },
    prepare({ title, subtitle, role, media }) {
      return {
        title: `${title} ${subtitle}`,
        subtitle: role,
        media: media,
      };
    },
  },
});
