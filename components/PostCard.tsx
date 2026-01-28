import moment from "moment/moment";
import Image from "next/image";
import Link from "next/link";
import { FaRegCalendar } from "react-icons/fa";
import { BsArrowRightShort } from "react-icons/bs";
import { Post } from "@/types";
import { websiteConfig } from "@/config/site";
import { cleanExcerpt } from "@/utils/functions";

interface PostCardProps {
  post: Post;
}

const PostCard = ({ post }: PostCardProps) => {
  return (
    <Link href={`/posts/${post.slug}`}>
      <div className={`flex flex-col gap-3 sm:gap-5 rounded cursor-pointer`}>
        <div className="mb-3">
          <Image
            src={post.featuredImage.node.sourceUrl}
            width={500}
            height={500}
            loading="eager"
            alt={post.title}
            className="object-contain sm:object-fill object-top w-full sm:h-72 md:h-60 rounded"
          />
        </div>

        <div>
          <p className="text-sm font-medium text-[#7c7c7c]">
            {post.categories.nodes[0].name}
          </p>
          <h2 className="sm:text-xl font-semibold hover:text-rose-500">
            {post.title}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <div>
            <Image
              src={websiteConfig.author.imageUrl}
              width={40}
              height={40}
              alt={websiteConfig.author.name}
              className="cursor-pointer object-cover object-top rounded-full"
            />
          </div>
          <div>
            <p className="cursor-pointer text-sm font-medium">
              {websiteConfig.author.name}
            </p>
            <div className="flex items-center gap-1 mt-1">
              <FaRegCalendar className="text-rose-500" />
              <p className="text-[#7c7c7c] text-sm">
                {moment(post.date).format("MMM DD YYYY")}
              </p>
            </div>
          </div>
        </div>

        <div>
          <p className="text-sm sm:text-base">{cleanExcerpt(post.excerpt)}</p>
        </div>
        <span className="flex items-center gap-1 text-sm sm:text-base font-medium text-rose-500">
          Read more
          <BsArrowRightShort className="text-xl sm:text-2xl" />
        </span>
      </div>
    </Link>
  );
};

export default PostCard;
