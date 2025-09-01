/**
 * Blog Queries
 */

import { defineQuery, groq } from "next-sanity";

// also used in file data/blog.ts
export const blogPostSimpleFields = /* groq */ `
  _id,
  _createdAt,
  title,
  slug,
  excerpt,
  featured,
  image {
    ...,
    "blurDataURL": asset->metadata.lqip,
    "imageColor": asset->metadata.palette.dominant.background,
  },
  publishDate,
  author->,
  categories[]->,
`;

const blogPostFields = /* groq */ `
  relatedPosts[]-> {
    ${blogPostSimpleFields}
  },
  body[]{
    ...,
    markDefs[]{
      ...,
      _type == "internalLink" => {
        "slug": @.reference->slug
      }
    }
  },
  ${blogPostSimpleFields}
  
  // "estReadingTime": round(length(pt::text(body)) / 5 / 180 ),
  // "related": *[_type == "blogPost" && count(categories[@._ref in ^.^.categories[]._ref]) > 0 ] | order(publishedDate desc, _createdAt desc) [0...2] {
  //   slug,
  //   title,
  //   excerpt,
  //   publishDate,
  //   "date": coalesce(publishedDate, _createdAt),
  //   "image": image
  // },
`;

const blogCategoryFields = /* groq */ `
  name,
  slug,
  description,
  priority,
`;

export const blogCategoryListQuery = defineQuery(`
  *[_type == "blogCategory" && defined(slug.current)] 
  | order(priority desc) {
    ${blogCategoryFields}
}`);

export const blogCategoryMetadateQuery = defineQuery(`
  *[_type == "blogCategory" && slug.current == $slug][0] {
    ${blogCategoryFields}
  }
`);

export const blogPostQuery = defineQuery(`
  *[_type == "blogPost" && slug.current == $slug][0] {
    ${blogPostFields}
}`);

export const blogPostMetadataQuery = defineQuery(`
  *[_type == "blogPost" && slug.current == $slug][0] {
    ${blogPostSimpleFields}
}`);

/**
 * NOTICE: this query is not directly used in the app,
 * but it is used to generate the type of BlogPostListQueryResult,
 * if you want to change this query, please update data/blog.ts
 */
export const blogPostListQuery = defineQuery(`
  *[_type == "blogPost" && defined(slug.current) && defined(publishDate)] 
  | order(publishDate desc) {
    ${blogPostSimpleFields}
}`);

export const blogPostListOfLatestQuery = defineQuery(`
  *[_type == "blogPost" && defined(slug.current) && defined(publishDate)] 
  | order(publishDate desc) [0...$count] {
    ${blogPostSimpleFields}
}`);

// search blog posts by keywords, not used in the app
export const searchBlogQuery = groq`
  *[_type == "blogPost" && defined(slug.current) && defined(publishDate) && _score > 0]
  | score(title match $query || excerpt match $query || pt::text(body) match $query)
  | order(_score desc) {
  _score,
  ${blogPostSimpleFields}
}`;

// get top 5 categories, not used in the app
export const blogCategoryWithCountQuery = groq`
  *[_type == "blogCategory"] {
  ${blogCategoryFields}
  "count": count(*[_type == "blogPost" && references(^._id)])
} | order(count desc) [0...5]`;

// ======================================================================================================================
