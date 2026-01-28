import { websiteConfig } from "@/config/site";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: `Privacy Policy - ${websiteConfig.siteName ?? "Website"}`,
  description: websiteConfig.description ?? "",
  keywords: websiteConfig.keywords ?? [],
  authors: [
    {
      name: websiteConfig.author?.name ?? "",
    },
  ],
};

function PrivacyPolicy() {
  return (
    <div>
      <h2 className="text-4xl font-bold capitalize text-center my-12">
        Privacy Page
      </h2>
    </div>
  );
}

export default PrivacyPolicy;
