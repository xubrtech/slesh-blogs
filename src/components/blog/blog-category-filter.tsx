/* eslint-disable @typescript-eslint/no-explicit-any */
// import Container from "@/components/container";
// import type { BlogCategoryListQueryResult } from "@/sanity.types";
// import { sanityFetch } from "@/sanity/lib/fetch";
import { blogCategoryListQuery } from '../../sanity/lib/queries';
import { sanityFetch } from '../../sanity/lib/fetch';
import Container from '../container';
import { BlogCategoryListDesktop } from './blog-category-list-desktop';
import { BlogCategoryListMobile } from './blog-category-list-mobile';

export async function BlogCategoryFilter() {
  const categoryList: any = await sanityFetch({
    query: blogCategoryListQuery,
    disableCache: true, // ya false, jo bhi requirement hai
  });

  return (
    <section className="w-full">
      {/* Desktop View, has Container */}
      <Container className="hidden md:block">
        <BlogCategoryListDesktop categoryList={categoryList} />
      </Container>

      {/* Mobile View, no Container */}
      <div className="block md:hidden w-full">
        <BlogCategoryListMobile categoryList={categoryList} />
      </div>
    </section>
  );
}
