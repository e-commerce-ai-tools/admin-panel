import React from "react";
import AppHeader from "../../../layout/AppHeader";
import { PageHeader } from "@ant-design/pro-components";

const Header: React.FC = () => {
  return (
    <AppHeader>
      <PageHeader title="Наявність пакування на складі"></PageHeader>
    </AppHeader>
  );
};

export default Header;
