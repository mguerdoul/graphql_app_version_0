"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { HiBars3BottomRight } from "react-icons/hi2";
import { RiMoonLine } from "react-icons/ri";
import { BiSun } from "react-icons/bi";
import Link from "next/link";
import { CategoryNode } from "@/types";
import { usePathname } from "next/navigation";

interface NavBarProps {
  categories: CategoryNode[];
}

const iconStyle =
  "text-2xl cursor-pointer hover:text-neutral-500 transition-colors";

function NavBar({ categories }: NavBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="flex items-center gap-4">
      <ul
        className={`${isOpen === false ? "h-0" : "h-[89%]"} ${
          theme === "light" ? "bg-white" : "bg-[#121212]"
        } transition-all duration-700 flex gap-5 capitalize md:relative absolute top-[4.1rem] md:top-0 left-0 w-full md:w-fit md:bg-transparent md:h-auto flex-col md:flex-row px-5 md:px-10 sm:px-16 md:p-0 overflow-hidden z-50`}
      >
        <li
          key="home"
          className="first:mt-5 md:first:mt-0 border-b md:border-0 border-neutral-200 py-2 md:p-0 "
        >
          <Link
            href="/"
            className={`hover:text-rose-600 transition-all ${pathname === "/" ? "text-rose-600 font-bold" : "font-thin"}`}
          >
            Home
          </Link>
        </li>
        {categories.map((category) => (
          <li
            key={category.slug}
            className="first:mt-5 md:first:mt-0 border-b md:border-0 border-neutral-200 py-2 md:p-0"
          >
            <Link
              href={`/category/${category.slug}`}
              className={`hover:text-rose-600 transition-all ${pathname === `/category/${category.slug}` ? "text-rose-600 font-bold" : "font-thin"}`}
            >
              {category.name}
            </Link>
          </li>
        ))}
        <li
          key="about"
          className="first:mt-5 md:first:mt-0 border-b md:border-0 border-neutral-200 py-2 md:p-0"
        >
          <Link
            href="/about/"
            className={`hover:text-rose-600 transition-all ${pathname === "/about" ? "text-rose-600 font-bold" : "font-thin"}`}
          >
            About us
          </Link>
        </li>
        <li
          key="contact"
          className="first:mt-5 md:first:mt-0 border-b md:border-0 border-neutral-200 py-2 md:p-0"
        >
          <Link
            href="/contact/"
            className={`hover:text-rose-600 ${pathname === "/contact" ? "text-rose-600 font-bold" : "font-thin"}`}
          >
            Contact us
          </Link>
        </li>
      </ul>

      {theme === "light" ? (
        <span className={iconStyle} onClick={() => setTheme("dark")}>
          <RiMoonLine />
        </span>
      ) : (
        <span className={iconStyle} onClick={() => setTheme("light")}>
          <BiSun />
        </span>
      )}
      <HiBars3BottomRight
        onClick={() => setIsOpen(!isOpen)}
        className={`md:hidden ${iconStyle}`}
      />
    </div>
  );
}

export default NavBar;
