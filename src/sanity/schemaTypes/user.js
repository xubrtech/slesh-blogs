import { format, parseISO } from "date-fns";
import { defineField } from "sanity";

const user = {
  name: "user",
  title: "User",
  type: "document",

  fields: [
    defineField({
      name: "name",
      title: "User Name",
      type: "string",
    }),
    defineField({
      name: "email",
      title: "User Email",
      type: "string",
    }),

    defineField({
      name: "image",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
  ],
  preview: {
    select: {
      id: "_id",
      name: "name",
      date: "_createdAt",
    },
    prepare({ id, name, date }) {
      const title = name;
      // get simple user id by concating the first 4 and last 4 characters
      const userid = `${id.substring(5, 9)}...${id.substring(id.length - 4)}`;
      const subtitle = `${format(parseISO(date), "yyyy/MM/dd")}-${userid}`;
      return {
        title,
        subtitle,
      };
    },
  },
};

export default user;
