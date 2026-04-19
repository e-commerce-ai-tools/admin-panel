import { ApolloError } from "@apollo/client";

export const is404 = (error: ApolloError) =>
  error.graphQLErrors &&
  error.graphQLErrors.length !== 0 &&
  error.graphQLErrors[0].extensions.code === "404";
