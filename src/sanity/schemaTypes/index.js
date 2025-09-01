// import { blockContent } from "./block-content";
import { categoryType } from "./categoryType";
import { postType } from "./postType";
import { authorType } from "./authorType";
import blogCategory from "./blog/blog-category";
import blogPost from "./blog/blog-post";
import blockContent from "./block-content";
import user from "./user";

export const schema = {
  types: [
    blockContent,
    categoryType,
    postType,
    authorType,
    blogCategory,
    blogPost,
    user,
  ],
};
