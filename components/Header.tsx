import Link from "next/link";
import NavBar from "./NavBar";
import { getCategories } from "@/server/requests";
import { websiteConfig } from "@/config/site";

async function Header() {
  const categories = await getCategories();
  return (
    <div className="py-4 md:py-6 flex items-center justify-between mb-10 border-b border-neutral-200 ">
      <div>
        <Link href={"/"}>
          <h2 className="text-2xl md:text-3xl">
            <span className="text-rose-600 font-bold">
              {websiteConfig.siteName.split(" ")[0]}
            </span>
            {` ${websiteConfig.siteName.split(" ").slice(1).join(" ")}`}
          </h2>
        </Link>
      </div>
      <NavBar categories={categories} />
    </div>
  );
}

export default Header;
