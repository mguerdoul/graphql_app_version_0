import Image from "next/image";
import parse, { domToReact, Element } from "html-react-parser";
import type { DOMNode } from "html-react-parser";
import sanitizeHtml from "sanitize-html";
import { PostDetails } from "@/types";
import { websiteConfig } from "@/config/site";
import { FaRegCalendar } from "react-icons/fa";
import moment from "moment";

interface PostContentProps {
  post: PostDetails;
}

export function PostContent({ post }: PostContentProps) {
  const cleanHtml = sanitizeHtml(post.content, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat([
      "img",
      "figure",
      "h2",
      "h3",
      "h4",
    ]),
    allowedAttributes: {
      img: ["src", "alt", "width", "height"],
      a: ["href"],
      "*": ["id", "class"],
    },
    exclusiveFilter(frame) {
      return frame.attribs?.class?.includes("rank-math");
    },
  });

  const parsedContent = parse(cleanHtml, {
    replace(domNode: any) {
      if (domNode instanceof Element && domNode.tagName === "img") {
        const { src, alt, width, height } = domNode.attribs;

        return (
          <Image
            src={src}
            alt={alt || ""}
            width={Number(width) || 800}
            height={Number(height) || 600}
            sizes="(max-width: 768px) 100vw, 800px"
            className="rounded-xl my-6"
          />
        );
      }

      if (domNode instanceof Element && domNode.tagName === "figure") {
        return (
          <figure className="my-2">
            {domToReact(domNode.children as DOMNode[])}
          </figure>
        );
      }
    },
  });

  return (
    <section className="prose prose-rose prose-lg sm:prose-xl max-w-none">
      <div className="py-4">
        {/* Title */}
        <h1 className="text-4xl md:text-4xl font-bold leading-tight mb-0!">
          {post.title}
        </h1>
      </div>
      <div className="mb-5 md:mb-10 overflow-hidden rounded-lg">
        <Image
          src={post.featuredImage.node.sourceUrl}
          width={800}
          height={500}
          alt={post.title}
          className="w-full h-auto object-cover object-top my-0!"
          priority
        />
      </div>

      <div className="flex flex-col gap-3 md:gap-5">
        {/* Author Section */}
        <div className="flex items-center gap-2">
          <div>
            <Image
              src={websiteConfig.author.imageUrl}
              width={60}
              height={60}
              alt={websiteConfig.author.name}
              className="m-0! cursor-pointer object-cover object-top rounded-full shrink-0"
            />
          </div>
          <div id="author">
            <p className="cursor-pointer m-0! text-base md:text-lg font-semibold hover:text-rose-600 transition-colors">
              {websiteConfig.author.name}
            </p>
            <div className="flex items-center gap-1">
              <FaRegCalendar className="text-rose-500 text-xs md:text-sm shrink-0" />
              <p className="text-gray-500 text-xs md:text-sm m-1!">
                {moment(post.date).format("MMM DD YYYY")}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <article className="leading-relaxed">{parsedContent}</article>
      </div>
    </section>
  );
}
