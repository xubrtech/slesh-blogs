// import { BlogCategoryFilter } from '@/components/blog/blog-category-filter';
// import BlogNewsLetter from '@/components/blog/blog-newslwtter';

import { BlogCategoryFilter } from '@/src/components/blog/blog-category-filter';
import Container from '@/src/components/container';

// import { NewsletterCard } from '@/components/newsletter/newsletter-card';
// import { HeaderSection } from '@/components/shared/header-section';

export default async function BlogListLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mb-16">
      <div className=" w-full flex flex-col items-center justify-center gap-8">
        {/* <BlogNewsLetter /> */}
        <BlogCategoryFilter />
      </div>

      <Container className="mt-8">{children}</Container>
    </div>
  );
}
