import React from "react";
import { Space } from "antd";

interface Props {
  children?: React.ReactNode;
}

const FormContainer = ({ children }: Props) => (
  <Space
    direction="vertical"
    size="middle"
    style={{ maxWidth: "1000px", margin: "auto", display: "flex" }}
  >
    {children}
  </Space>
);

export default FormContainer;
