import { websiteConfig } from "@/config/site";
import { Metadata } from "next";
import { getCategories } from "@/server/requests";
import Link from "next/link";

export const metadata: Metadata = {
  title: `Categories - ${websiteConfig.siteName ?? "Website"}`,
  description: websiteConfig.description ?? "",
  keywords: websiteConfig.keywords ?? [],
  authors: [
    {
      name: websiteConfig.author?.name ?? "",
    },
  ],
};

async function Categories() {
  const categories = await getCategories();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-6">Categories</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <Link href={`/category/${cat.slug}`} key={cat.id} className="block">
            <div className="rounded-lg p-6 border hover:shadow-lg transition-shadow bg-white">
              <h2 className="text-lg font-semibold mb-2 hover:text-rose-500">
                {cat.name}
              </h2>
              <p className="text-sm text-gray-500 mb-3">{cat.count} posts</p>
              {cat.description ? (
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {cat.description}
                </p>
              ) : (
                <p className="text-sm text-gray-400">No description</p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Categories;
