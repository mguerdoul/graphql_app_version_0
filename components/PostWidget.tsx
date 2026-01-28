"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getRecentPosts, getSimilarPosts } from "@/server/requests";
import { useTheme } from "next-themes";
import Image from "next/image";
import moment from "moment";
import { Post, SimilarPost } from "@/types";

interface PostWidgetProps {
  data: Post[] | SimilarPost[];
  is_slug?: boolean;
}

const PostWidget = ({ data, is_slug = true }: PostWidgetProps) => {
  // const [relatedPosts, setRelatedPosts] = useState<Post[] | SimilarPost[]>([]);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // useEffect(() => {
  //   if (slug) {
  //     getSimilarPosts(GRAPHQL_ENDPOINT_CLIENT, slug, categories).then((res) =>
  //       setRelatedPosts(res),
  //     );
  //   } else {
  //     getRecentPosts(GRAPHQL_ENDPOINT_CLIENT).then((res) =>
  //       setRelatedPosts(res),
  //     );
  //   }
  // }, [slug, categories]);

  if (!mounted) {
    return null;
  }

  return (
    <div
      className={`${
        theme === "light"
          ? "bg-[#f7f7f7] text-[#1d1e20]"
          : "bg-[#1d1e20] text-[#f7f7f7]"
      } rounded-lg p-5 py-6`}
    >
      <h2 className="mb-8 pb-3 text-lg font-semibold border-b border-[#d4d4d4]">
        {is_slug ? "Related Posts" : "Recent Posts"}
      </h2>
      <div>
        <ul className="flex flex-col gap-5">
          {data.map((post) => (
            <Link
              href={`/posts/${post.slug}`}
              key={post.slug}
              className="flex items-center gap-1 border-b border-[#d4d4d4] pb-2"
            >
              <Image
                src={post.featuredImage.node.sourceUrl}
                width={50}
                height={50}
                alt={post.title}
                className="rounded-full object-cover object-top w-10 h-10 aspect-auto mr-1"
              />
              <li className="hover:text-rose-500">
                <p className="text-sm">{post.title.slice(0, 25)}...</p>
                <p className="text-xs">
                  {moment(post.date).format("MMM, DD YYYY")}
                </p>
              </li>
            </Link>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PostWidget;
