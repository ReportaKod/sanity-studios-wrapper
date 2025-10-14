import { defineField, defineType } from "sanity";
import { PlayIcon } from '@sanity/icons'

export default defineType({
  name: "youtube",
  title: "YouTube Video",
  type: "object",
  icon: PlayIcon,
  fields: [
    defineField({
      name: "url",
      title: "YouTube URL",
      type: "url",
      description: "Paste the YouTube video URL here",
      validation: (rule) => rule.required().uri({
        scheme: ['http', 'https']
      }),
    }),
    defineField({
      name: "title",
      title: "Video Title",
      type: "string",
      description: "Optional title for the video",
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
      description: "Optional caption for the video",
    }),
  ],
  preview: {
    select: {
      title: "title",
      url: "url",
    },
    prepare({ title, url }) {
      return {
        title: title || "YouTube Video",
        subtitle: url,
        media: PlayIcon,
      };
    },
  },
});
