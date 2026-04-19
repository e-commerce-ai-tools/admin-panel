import { ApolloClient, createHttpLink, InMemoryCache } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import store from "../redux/store";

const httpLink = createHttpLink({
  uri: `${process.env.REACT_APP_BACKEND_URL}/graphql`,
  fetchOptions: { mode: "cors" },
});

const authLink = setContext((_, { headers = {} }) => {
  const { accessToken } = store.getState().auth;
  const authorization = accessToken ? `Bearer ${accessToken}` : "";
  return { headers: { ...headers, authorization } };
});

export const apolloClient = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});
