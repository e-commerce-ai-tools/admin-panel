import React from "react";
import { Redirect, Route, Switch } from "react-router-dom";
import LoginPage from "../pages/login";
import { routes } from "./routes";
import AcidBackground from "../components/extra/AcidBackground";
import LinksPage from "../pages/links";

const LoginRouter: React.FC = () => {
  return (
    <AcidBackground>
      <Switch>
        <Route path={routes.auth.login} component={() => <LoginPage />} />
        <Route path={routes.links} component={() => <LinksPage />} />
        <Redirect to={routes.links} />
      </Switch>
    </AcidBackground>
  );
};

export default LoginRouter;
