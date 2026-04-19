import React from "react";
import { Provider } from "react-redux";
import store from "./redux/store";
import AppRouter from "./router/AppRouter";
import { ApolloProvider } from "@apollo/client";
import { apolloClient } from "./graphql";

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <ApolloProvider client={apolloClient}>
        <AppRouter />
      </ApolloProvider>
    </Provider>
  );
};

export default App;
