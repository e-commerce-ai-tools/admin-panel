import React from "react";
import { Layout } from "antd";

interface Props {
  children?: React.ReactNode;
}

const AppHeader = ({ children }: Props) => (
  <Layout.Header
    style={{
      padding: 0,
      height: "auto",
      backgroundColor: "#fff",
      position: "sticky",
      zIndex: 1,
      top: 0,
      borderBottom: "2px solid #f5f5f5",
    }}
  >
    {children}
  </Layout.Header>
);

export default AppHeader;
