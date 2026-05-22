import { GraphQLClient, gql } from 'graphql-request'

const endpoint = import.meta.env.VITE_HYGRAPH_ENDPOINT

const graphcms = new GraphQLClient(endpoint)

export const getArticles = async () => {
  const query = gql`
    query Articles {
      articles(orderBy: date_DESC) {
        id
        title
        slug
        excerpt
        author
        date
        category
        featured
        content {
          html
        }
        image {
          url
        }
      }
    }
  `

  const data = await graphcms.request(query)
  return data.articles
}

export const getArticle = async (slug: string) => {
  const query = gql`
    query Article($slug: String!) {
      article(where: { slug: $slug }) {
        id
        title
        slug
        excerpt
        author
        date
        category
        featured
        content {
          html
        }
        image {
          url
        }
      }
    }
  `

  const data = await graphcms.request(query, { slug })
  return data.article
}