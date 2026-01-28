import { getCategories, getPosts, getRecentPosts } from "@/server/requests";
import PostCard from "@/components/PostCard";
import PostWidget from "@/components/PostWidget";
import CategoriesWidget from "@/components/categories";
import { Metadata } from "next";
import { websiteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Home - ${websiteConfig.siteName ?? "Website"}`,
  description: websiteConfig.description ?? "",
  keywords: websiteConfig.keywords ?? [],
  authors: [{ name: websiteConfig.author.name ?? "" }],
};

export default async function Home() {
  const posts = await getPosts();
  const recentsPosts = await getRecentPosts();
  const list_categories = await getCategories();
  return (
    <main className="mb-10 relative">
      <div className="flex md:flex-row flex-col gap-5 relative">
        {/* blog posts (Left Side) */}
        <div className="basis-1/2 flex-1 grid lg:grid-cols-2 gap-10 lg:gap-y-12 lg:gap-6">
          {posts.map((post) => (
            <PostCard post={post} key={post.id} />
          ))}
        </div>

        {/* line between (posts) & (postWidget,Categories) */}
        <div className="w-1 hidden md:block border-r border-neutral-200"></div>

        {/* postWidgets and Categories (Right Side) */}
        <div className="relative md:sticky top-2 left-0 right-0 flex-2 md:w-72 lg:w-80 h-fit flex flex-col gap-10">
          <PostWidget data={recentsPosts} is_slug={false} />
          <CategoriesWidget categories={list_categories} />
        </div>
      </div>
    </main>
  );
}
