import { Layout } from "antd";
import React, { useState } from "react";
import AppLogo from "./AppLogo";
import AppMenu from "./AppMenu";

const AppSidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <Layout.Sider
      collapsible
      collapsed={collapsed}
      onCollapse={setCollapsed}
      style={{
        overflow: "auto",
        height: "100vh",
        position: "sticky",
        left: 0,
        top: 0,
      }}
    >
      <AppLogo />
      <AppMenu />
    </Layout.Sider>
  );
};

export default AppSidebar;
