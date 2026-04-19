import React from "react";
import { Space } from "antd";
import AppHeader from "../../../layout/AppHeader";
import CreateButton from "../../../components/common/buttons/CreateButton";
import { routes } from "../../../router/routes";
import HiddenFilter from "../../../components/common/filters/HiddenFilter";
import { PageHeader } from "@ant-design/pro-components";

const Header: React.FC = () => (
  <AppHeader>
    <PageHeader
      title="Категорії"
      extra={[
        <Space wrap>
          <HiddenFilter key="hidden" />
          <CreateButton key="create" route={routes.category.create} />
        </Space>,
      ]}
    />
  </AppHeader>
);

export default Header;
