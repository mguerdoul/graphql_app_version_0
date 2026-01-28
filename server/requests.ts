import {
  AdjacentPostsParams,
  CategoryNode,
  Post,
  PostDetails,
  SimilarPost,
} from "@/types";
import { gql } from "graphql-request";

const getGraphQLEndpoint = (): string => {
  const endpoint = process.env.WP_ENDPOINT;
  if (!endpoint) {
    throw new Error("WP_ENDPOINT environment variable is not set");
  }
  return endpoint;
};
// TODO: Fetching Posts infos !
export const getPosts = async (): Promise<Post[]> => {
  const query = gql`
    query getPosts {
      posts(first: 10) {
        nodes {
          id
          title
          slug
          excerpt
          author {
            node {
              id
              name
              description
            }
          }
          featuredImage {
            node {
              sourceUrl
              altText
              mediaType
            }
          }
          categories {
            nodes {
              id
              name
              slug
              count
              description
            }
          }
          date
        }
      }
    }
  `;
  const res = await fetch(getGraphQLEndpoint(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: query,
    }),
    next: {
      revalidate: 60, // cache for 60s (ISR)
    },
  });
  // const res = await request(graphqlAPI, query);
  if (!res.ok) {
    throw new Error(`WPGraphQL error getPosts: ${res.status}`);
  }

  const { data } = await res.json();
  return data.posts.nodes;
};

// TODO: Fetching Categories infos !
export const getCategories = async (): Promise<CategoryNode[]> => {
  const query = gql`
    query GetGategories {
      categories(first: 3) {
        nodes {
          id
          slug
          name
          count
          description
        }
      }
    }
  `;

  const res = await fetch(getGraphQLEndpoint(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: query,
    }),
    next: {
      revalidate: 60, // cache for 60s (ISR)
    },
  });

  // const res = await request(graphqlAPI, query);
  if (!res.ok) {
    throw new Error(`WPGraphQL error getCategories: ${res.status}`);
  }

  const { data } = await res.json();

  return data.categories.nodes;
};

// TODO: Fetching Single Post by Slug !
export const getPostDetails = async (slug: string): Promise<PostDetails> => {
  const query = gql`
    query GetPostDetails($slug: ID!) {
      post(id: $slug, idType: SLUG) {
        id
        title
        slug
        excerpt
        date
        featuredImage {
          node {
            altText
            id
            sourceUrl
          }
        }
        author {
          node {
            description
            name
            id
            avatar {
              url
            }
          }
        }
        date

        slug
        content
        categories {
          nodes {
            id
            slug
            name
            count
            description
          }
        }
      }
    }
  `;

  const res = await fetch(getGraphQLEndpoint(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: query,
      variables: { slug },
    }),
    next: {
      revalidate: 60, // cache for 60s (ISR)
    },
  });
  // const res = await request(graphqlAPI, query);
  if (!res.ok) {
    throw new Error(`WPGraphQL error getPostDetails: ${res.status}`);
  }

  const { data } = await res.json();

  return data.post;
};

// TODO: Fetching Similar Posts !
export const getSimilarPosts = async (
  postId: string[],
  categories: string[],
): Promise<SimilarPost[]> => {
  try {
    const query = gql`
      query GetSimilarPosts($postId: [ID!]!, $categories: [ID!]!) {
        posts(
          first: 3
          where: {
            notIn: $postId
            categoryIn: $categories
            orderby: { field: DATE, order: DESC }
          }
        ) {
          nodes {
            title
            slug
            date
            featuredImage {
              node {
                sourceUrl
                altText
                mediaType
              }
            }
          }
        }
      }
    `;
    const res = await fetch(getGraphQLEndpoint(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: query,
        variables: {
          postId,
          categories,
        },
      }),
      next: {
        revalidate: 60, // cache for 60s (ISR)
      },
    });
    // const res = await request(graphqlAPI, query);
    if (!res.ok) {
      throw new Error(`WPGraphQL error from simillarPosts: ${res.status}`);
    }

    const { data } = await res.json();
    return data.posts.nodes;
  } catch (error) {
    console.error("Error fetching similar posts:", error);
    return [];
  }
};

// TODO: Fetching Adjacent Posts !
export const getAdjacentPosts = async (
  params: AdjacentPostsParams,
): Promise<any> => {
  const query = gql`
    query GetAdjacentPosts(
      $postId: [ID!]!
      $after: DateInput
      $before: DateInput
    ) {
      next: posts(
        first: 1
        where: {
          notIn: $postId
          dateQuery: { after: $after }
          orderby: { field: DATE, order: ASC }
        }
      ) {
        nodes {
          title
          slug
          date
          featuredImage {
            node {
              sourceUrl
            }
          }
        }
      }

      previous: posts(
        first: 1
        where: {
          notIn: $postId
          dateQuery: { before: $before }
          orderby: { field: DATE, order: DESC }
        }
      ) {
        nodes {
          title
          slug
          date
          featuredImage {
            node {
              sourceUrl
            }
          }
        }
      }
    }
  `;
  const res = await fetch(getGraphQLEndpoint(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: query,
      variables: params,
    }),
    next: {
      revalidate: 60, // cache for 60s (ISR)
    },
  });
  // const res = await request(graphqlAPI, query);
  if (!res.ok) {
    throw new Error(`WPGraphQL error getAdjacentPosts: ${res.status}`);
  }

  const { data } = await res.json();

  return {
    previous: data.previous.nodes.length > 0 ? data.previous.nodes[0] : null,
    next: data.next.nodes.length > 0 ? data.next.nodes[0] : null,
  };
};

export const getCategoryPost = async (slug: string): Promise<Post[]> => {
  const query = gql`
    query GetCategoryPost($slug: String!) {
      posts(where: { categoryName: $slug }) {
        nodes {
          id
          author {
            node {
              description
              name
              id
              avatar {
                url
              }
            }
          }
          date
          slug
          title
          excerpt
          featuredImage {
            node {
              altText
              id
              sourceUrl
            }
          }
          categories {
            nodes {
              name
              slug
            }
          }
        }
      }
    }
  `;

  const res = await fetch(getGraphQLEndpoint(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: query,
      variables: {
        slug,
      },
    }),
    next: {
      revalidate: 60, // cache for 60s (ISR)
    },
  });
  // const res = await request(graphqlAPI, query);
  if (!res.ok) {
    throw new Error(`WPGraphQL error getCategoryPost: ${res.status}`);
  }

  const { data } = await res.json();

  return data.posts.nodes;
};

//  TODO: Fetching FEAUTURED Posts
export const getFeaturedPosts = async (): Promise<Post[]> => {
  const query = gql`
    query GetFeaturedPosts {
      posts(first: 5, where: { orderby: { field: DATE, order: ASC } }) {
        nodes {
          id
          author {
            node {
              description
              name
              id
              avatar {
                url
              }
            }
          }
          date
          slug
          title
          excerpt
          featuredImage {
            node {
              altText
              id
              sourceUrl
            }
          }
          categories {
            nodes {
              name
              slug
            }
          }
        }
      }
    }
  `;

  const res = await fetch(getGraphQLEndpoint(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: query,
    }),
    next: {
      revalidate: 60, // cache for 60s (ISR)
    },
  });
  // const res = await request(graphqlAPI, query);
  if (!res.ok) {
    throw new Error(`WPGraphQL error getFeaturedPosts: ${res.status}`);
  }

  const { data } = await res.json();

  return data.posts.nodes;
};

// todo: Fetching Recent Posts
export const getRecentPosts = async (): Promise<Post[]> => {
  const query = gql`
    query GetFeaturedPosts {
      posts(first: 5, where: { orderby: { field: DATE, order: DESC } }) {
        nodes {
          id
          author {
            node {
              description
              name
              id
              avatar {
                url
              }
            }
          }
          date
          slug
          title
          excerpt
          featuredImage {
            node {
              altText
              id
              sourceUrl
            }
          }
          categories {
            nodes {
              name
              slug
            }
          }
        }
      }
    }
  `;

  const res = await fetch(getGraphQLEndpoint(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: query,
    }),
    next: {
      revalidate: 60, // cache for 60s (ISR)
    },
  });
  // const res = await request(graphqlAPI, query);
  if (!res.ok) {
    throw new Error(`WPGraphQL error getRecentPosts: ${res.status}`);
  }

  const { data } = await res.json();
  return data.posts.nodes;
};
