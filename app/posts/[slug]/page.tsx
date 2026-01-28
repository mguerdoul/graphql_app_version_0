import Author from "@/components/Author";
import Categories from "@/components/categories";
import { PostContent } from "@/components/PostContent";
import PostWidget from "@/components/PostWidget";
import {
  getCategories,
  getPostDetails,
  getSimilarPosts,
} from "@/server/requests";
import { cleanExcerpt } from "@/utils/functions";
import type { Metadata, ResolvingMetadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const slug = (await params).slug;

  // fetch post information
  const post = await getPostDetails(slug);

  return {
    title: post.title,
    description: cleanExcerpt(post.excerpt),
  };
}

async function page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostDetails(slug);
  const list_categories = await getCategories();

  const simillarPostsCategories = await getSimilarPosts(
    [post.id],
    post.categories.nodes.map((category) => category.id),
  );

  return (
    <div className="relative">
      <div className="flex md:flex-row flex-col gap-5 relative">
        {/* blog post (Left Side) */}
        <div className="flex flex-col flex-1 gap-8">
          <PostContent post={post} />
          <Author author={post.author.node} />
          {/* <CommentsForm slug={post.slug} />
          <Comments slug={post.slug} /> */}
        </div>

        {/* line between (post) & (postWidget,Categories) */}
        <div className="w-1 hidden md:block border-r border-neutral-200"></div>

        {/* postWidgets and Categories (Right Side) */}
        <div className="relative md:sticky top-2 left-0 right-0 md:w-72 lg:w-80 h-fit flex flex-col gap-10">
          <PostWidget data={simillarPostsCategories} />
          <Categories categories={list_categories} />
        </div>
      </div>
    </div>
  );
}

export default page;
