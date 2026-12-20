import { defineField, defineType } from "sanity";

export const job = defineType({
  name: "job",
  title: "Open Positions (Careers)",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Job Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "department",
      title: "Department",
      type: "string",
      options: {
        list: [
          { title: "Design & Planning", value: "Design & Planning" },
          { title: "Construction", value: "Construction" },
          { title: "Engineering", value: "Engineering" },
          { title: "Sales & Marketing", value: "Sales & Marketing" },
          { title: "Finance & Legal", value: "Finance & Legal" },
          { title: "Operations", value: "Operations" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      initialValue: "Mumbai HQ",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "type",
      title: "Employment Type",
      type: "string",
      initialValue: "Full Time",
      options: {
        list: ["Full Time", "Part Time", "Contract"],
      },
    }),
    defineField({
      name: "experience",
      title: "Experience Required (e.g. 3–5 Years)",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Role Summary",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "isActive",
      title: "Active / Open for Applications",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "department",
    },
  },
});
