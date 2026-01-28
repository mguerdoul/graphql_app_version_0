export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  author: Author;
  featuredImage: FeaturedImage;
  categories: Categories;
  date: string; // ISO date string
}

export interface Author {
  node: AuthorNode;
}

export interface AuthorNode {
  id: string;
  name: string;
  description: string;
}

export interface FeaturedImage {
  node: FeaturedImageNode;
}

export interface FeaturedImageNode {
  sourceUrl: string;
  altText: string;
  mediaType: "image" | string;
}

export interface Categories {
  nodes: CategoryNode[];
}

export interface CategoryNode {
  id: string;
  name: string;
  slug: string;
  count: number;
  description: string;
}

export interface PostDetails extends Post {
  content: string;
  featuredImage: FeaturedImage;
  author: Author;
  categories: Categories;
}

export interface SimilarPost {
  title: string;
  slug: string;
  date: string; // ISO 8601 date string
  featuredImage: FeaturedImage;
}

export interface DateInput {
  year: number;
  month: number;
  day: number;
}

export interface AdjacentPostsParams {
  postId: string[]; // WPGraphQL: notIn expects an array of IDs
  after: DateInput;
  before: DateInput;
}
