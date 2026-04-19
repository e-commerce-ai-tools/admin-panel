import React from "react";
import useTitle from "../hooks/useTitle";
import { Button } from "antd";
import AppHeader from "../layout/AppHeader";
import { SyncOutlined } from "@ant-design/icons";
import { PageHeader } from "@ant-design/pro-components";

const Dashboard: React.FC = () => {
  useTitle("Аналітика");

  return (
    <AppHeader>
      <PageHeader
        title="Аналітика"
        extra={[
          <Button key="refresh" icon={<SyncOutlined />}>
            Оновити
          </Button>,
        ]}
      />
    </AppHeader>
  );
};

export default Dashboard;
