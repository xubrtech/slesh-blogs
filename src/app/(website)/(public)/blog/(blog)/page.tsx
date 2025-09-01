// import BlogGrid from '@/components/blog/blog-grid';
// import EmptyGrid from '@/components/shared/empty-grid';
// import CustomPagination from '@/components/shared/pagination';
// import { siteConfig } from '@/config/site';
// import { getBlogs } from '@/data/blog';
// import { POSTS_PER_PAGE } from '@/lib/constants';
// import { constructMetadata } from '@/lib/metadata';

import { Button } from '@/src/components/ui/button';

// export const metadata = constructMetadata({
//   title: 'Blog',
//   description: 'Read our latest blog posts',
//   canonicalUrl: `${siteConfig.url}/blog`,
// });

// export default async function BlogIndexPage({
//   searchParams,
// }: {
//   searchParams?: { [key: string]: string | string[] | undefined };
// }) {
//   console.log('BlogIndexPage, searchParams', searchParams);
//   const { page } = searchParams as { [key: string]: string };
//   const currentPage = page ? Number(page) : 1;
//   const { posts, totalCount } = await getBlogs({ currentPage });
//   const totalPages = Math.ceil(totalCount / POSTS_PER_PAGE);

//   return (
//     <div>
//       {/* when no posts are found */}
//       {posts?.length === 0 && <EmptyGrid />}

//       {/* when posts are found */}
//       {posts && posts?.length > 0 && (
//         <div>
//           <BlogGrid posts={posts} />

//           <div className="mt-8 flex items-center justify-center">
//             <CustomPagination routePreix="/blog" totalPages={totalPages} />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
// import { Button } from '../components/ui/button';

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <div className=" text-red-700">test</div>
      <div>
        <Button>Click me</Button>
      </div>
    </div>
  );
}
