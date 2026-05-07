import { GraphQLClient } from 'graphql-request'

const hypraphUrl = import.meta.env.VITE_HYGRAPH_URL

export const graphClient = new GraphQLClient(hypraphUrl)