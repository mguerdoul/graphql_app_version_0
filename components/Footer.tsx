"use client";

import { websiteConfig } from "@/config/site";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";

function Footer() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <footer
      className={`w-full border-t ${theme === "dark" ? "border-gray-700" : "border-gray-200"} py-6 mt-10`}
    >
      <div className="container mx-auto px-4 text-center">
        <p
          className={`text-sm ${theme === "dark" ? "text-gray-200" : "text-gray-900"}`}
        >
          &copy; {new Date().getFullYear()} {websiteConfig.siteName}. All rights
          reserved.
        </p>
      </div>
      <div className="container mx-auto px-4 text-center">
        <ul className="flex justify-center space-x-4">
          <li>
            <Link
              href="/privacy-policy"
              className={`text-sm ${theme === "dark" ? "text-gray-200" : "text-gray-900"} hover:text-rose-500`}
            >
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link
              href="/terms-of-service"
              className={`text-sm ${theme === "dark" ? "text-gray-200" : "text-gray-900"} hover:text-rose-500`}
            >
              Terms of Service
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
