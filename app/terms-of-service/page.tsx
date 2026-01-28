import { websiteConfig } from "@/config/site";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: `Terms Of Services - ${websiteConfig.siteName ?? "Website"}`,
  description: websiteConfig.description ?? "",
  keywords: websiteConfig.keywords ?? [],
  authors: [
    {
      name: websiteConfig.author?.name ?? "",
    },
  ],
};

function Tos() {
  return (
    <div>
      <h2 className="text-4xl font-bold capitalize text-center my-12">
        Terms Of Services
      </h2>
    </div>
  );
}

export default Tos;
