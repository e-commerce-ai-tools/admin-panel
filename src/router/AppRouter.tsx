import React from "react";
import { BrowserRouter, Route } from "react-router-dom";
import LoginRouter from "./LoginRouter";
import AdminRouter from "./AdminRouter";
import { useSelector } from "react-redux";
import { State } from "../redux/reducers";
import { QueryParamProvider } from "use-query-params";
import { useCurrentUser } from "../graphql/requests/user/current.user.query";

const AppRouter: React.FC = () => {
  const user = useCurrentUser();
  const { accessToken } = useSelector((state: State) => state.auth);

  return (
    <BrowserRouter>
      <QueryParamProvider ReactRouterRoute={Route}>
        {accessToken ? user && <AdminRouter /> : <LoginRouter />}
      </QueryParamProvider>
    </BrowserRouter>
  );
};

export default AppRouter;
