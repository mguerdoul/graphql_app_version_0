"use client";

import { websiteConfig } from "@/config/site";
import { AuthorNode } from "@/types";
import moment from "moment";
import { useTheme } from "next-themes";
import Image from "next/image";
import { useState, useEffect } from "react";

interface AuthorProps {
  author: AuthorNode;
}

const Author = ({ author }: AuthorProps) => {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }
  return (
    <section className="mt-5">
      <div
        className={`${
          theme === "light"
            ? "bg-[#f7f7f7] text-[#1d1e20]"
            : "bg-[#1d1e20] text-[#f7f7f7]"
        } relative rounded-lg p-5 py-6 pt-18 md:pt-16 lg:pt-18 text-center flex items-center gap-2`}
      >
        <div className="absolute -top-12 left-1/2 -translate-x-1/2">
          <Image
            src={websiteConfig.author.imageUrl}
            width={100}
            height={100}
            alt={websiteConfig.author.name}
            className="cursor-pointer object-cover object-top rounded-full"
          />
        </div>

        <div className="flex flex-col gap-1 md:gap-0 lg:gap-3 mx-auto">
          <h2 className="text-xl sm:text-3xl md:text-xl lg:text-3xl font-bold font-serif">
            {websiteConfig.author.name}
          </h2>
          <p className="text-sm md:text-base capitalize">
            {websiteConfig.author.description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Author;
