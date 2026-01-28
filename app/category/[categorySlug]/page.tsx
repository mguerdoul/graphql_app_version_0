import PostCard from "@/components/PostCard";
import { getCategoryPost } from "@/server/requests";
import { capitalizeFirstChar } from "@/utils/functions";
import { Metadata } from "next";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ categorySlug: string }>;
}): Promise<Metadata> => {
  const resolvedParams = await params;
  return {
    title: `Category - ${capitalizeFirstChar(resolvedParams.categorySlug)}`,
    description: `Posts in the ${resolvedParams.categorySlug} category`,
  };
};

async function page({ params }: { params: Promise<{ categorySlug: string }> }) {
  const resolvedParams = await params;
  const posts = await getCategoryPost(resolvedParams.categorySlug);

  return (
    <div>
      <h2 className="text-4xl font-bold capitalize text-center my-12">
        {resolvedParams.categorySlug}
      </h2>
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-y-12 lg:gap-6">
        {posts.length > 0 ? (
          posts.map((post) => <PostCard post={post} key={post.id} />)
        ) : (
          <p>No posts found in this category.</p>
        )}
      </div>
    </div>
  );
}

export default page;
