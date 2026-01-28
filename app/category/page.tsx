import { websiteConfig } from "@/config/site";
import { Metadata } from "next";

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

function Categories() {
  return <div>Categories</div>;
}

export default Categories;
