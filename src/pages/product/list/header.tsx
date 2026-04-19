import React from "react";
import { Space } from "antd";
import AppHeader from "../../../layout/AppHeader";
import SearchFilter from "../../../components/common/filters/SearchFilter";
import CreateButton from "../../../components/common/buttons/CreateButton";
import { routes } from "../../../router/routes";
import CategoryFilter from "../../../components/common/filters/CategoryFilter";
import HiddenFilter from "../../../components/common/filters/HiddenFilter";
import { PageHeader } from "@ant-design/pro-components";

const Header: React.FC = () => (
  <AppHeader>
    <PageHeader
      title="Продукція"
      extra={
        <Space wrap>
          <HiddenFilter />
          <CategoryFilter />
          <SearchFilter />
          <CreateButton route={routes.product.create} />
        </Space>
      }
    />
  </AppHeader>
);

export default Header;
