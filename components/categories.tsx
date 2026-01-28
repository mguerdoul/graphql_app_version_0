"use client";
import { getCategories } from "@/server/requests";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { CategoryNode } from "@/types";
const GRAPHQL_ENDPOINT_CLIENT = process.env.NEXT_PUBLIC_WP_ENDPOINT_CLIENT!;

type CategoriesProps = {
  categories: CategoryNode[];
};

const CategoriesWidget = ({ categories }: CategoriesProps) => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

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
        Categories
      </h2>
      <div>
        <ul className="flex flex-col gap-5">
          {categories.map((category) => (
            <Link href={`/category/${category.slug}`} key={category.slug}>
              <li className="border-b border-[#d4d4d4] pb-2 text-sm hover:text-rose-500">
                {category.name}
              </li>
            </Link>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CategoriesWidget;
