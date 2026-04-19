import React from "react";
import { Button } from "antd";
import { SyncOutlined } from "@ant-design/icons";
import AppHeader from "../../layout/AppHeader";
import { PageHeader } from "@ant-design/pro-components";

const Header: React.FC = () => {
  return (
    <AppHeader>
      <PageHeader
        title="Сповіщення"
        extra={[
          <Button key="refresh" icon={<SyncOutlined />}>
            Оновити
          </Button>,
        ]}
      />
    </AppHeader>
  );
};

export default Header;
