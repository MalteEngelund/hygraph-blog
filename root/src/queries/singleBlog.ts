import { gql } from "graphql-request";

export const getSingleBlog = gql`
  query ($slug: String!) {
    blogPost(where: { slug: $slug }) {
      title
    textContent {
      raw
    }
    image {
      url
    }
    slug
    date
    }
  }
`