import React from "react";
import { PageHeader } from "@ant-design/pro-components";
import AppHeader from "../../../layout/AppHeader";
import SearchFilter from "../../../components/common/filters/SearchFilter";
import CreateButton from "../../../components/common/buttons/CreateButton";
import { routes } from "../../../router/routes";

const Header: React.FC = () => (
  <AppHeader>
    <AppHeader>
      <PageHeader
        title="Пакування"
        extra={[
          <SearchFilter key="search" />,
          <CreateButton key="create" route={routes.package.create} />,
        ]}
      />
    </AppHeader>
  </AppHeader>
);

export default Header;
