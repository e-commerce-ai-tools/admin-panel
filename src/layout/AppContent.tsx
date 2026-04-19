import { Layout } from "antd";
import React from "react";

interface Props {
  children?: React.ReactNode;
}

const AppContent = ({ children }: Props) => (
  <Layout.Content style={{ margin: 16 }}>{children}</Layout.Content>
);

export default AppContent;
