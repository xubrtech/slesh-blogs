// import { POSTS_PER_PAGE } from "@/lib/constants";
// import { sanityFetch } from "@/sanity/lib/fetch";
// import { blogPostSimpleFields } from "@/sanity/lib/queries";

import { POSTS_PER_PAGE } from '../lib/constants';
import { sanityFetch } from '../sanity/lib/fetch';
import { blogPostSimpleFields } from '../sanity/lib/queries';

/**
 * get blogs from sanity
 */
export async function getBlogs({
  category,
  currentPage,
}: {
  category?: string;
  currentPage: number;
}) {
  const { countQuery, dataQuery } = buildQuery(category, currentPage);
  const [totalCount, posts] = await Promise.all([
    sanityFetch({ query: countQuery, disableCache: true }),
    sanityFetch({ query: dataQuery, disableCache: true }),
  ]);
  return { posts, totalCount };
}

/**
 * build count and data query for get blogs from sanity
 */
const buildQuery = (category?: string, currentPage = 1) => {
  const categoryCondition = category
    ? `&& "${category}" in categories[]->slug.current`
    : '';
  const offsetStart = (currentPage - 1) * POSTS_PER_PAGE;
  const offsetEnd = offsetStart + POSTS_PER_PAGE;

  const countQuery = `count(*[_type == "blogPost" && defined(slug.current) && defined(publishDate) 
       ${categoryCondition} ])`;

  const dataQuery = `*[_type == "blogPost" && defined(slug.current) && defined(publishDate) 
       ${categoryCondition} ] | order(publishDate desc) [${offsetStart}...${offsetEnd}] {
        ${blogPostSimpleFields}
    }`;

  return { countQuery, dataQuery };
};
