import React from "react";
import { Layout } from "antd";
import AppSidebar from "./AppSidebar";

interface Props {
  children?: React.ReactNode;
}

const AppLayout = ({ children }: Props) => {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <AppSidebar />
      <Layout>{children}</Layout>
    </Layout>
  );
};

export default AppLayout;
