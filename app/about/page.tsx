import { websiteConfig } from "@/config/site";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: `About - ${websiteConfig.siteName ?? "Website"}`,
  description: websiteConfig.description ?? "",
  keywords: websiteConfig.keywords ?? [],
  authors: [
    {
      name: websiteConfig.author?.name ?? "",
    },
  ],
};

function page() {
  return (
    <div>
      <h2 className="text-4xl font-bold capitalize text-center my-12">About</h2>
    </div>
  );
}

export default page;
