import { gql } from 'graphql-request'

export const blogPostQuery = gql`
  query Blogposts {
  blogPosts {
    title
    textContent {
      raw
    }
    textSummary {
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