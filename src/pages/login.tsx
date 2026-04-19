import React from "react";
import { Card, Row, Space, Typography } from "antd";
import Logo from "../components/common/Logo";
import useTitle from "../hooks/useTitle";
import Form from "../components/login/form";

const LoginLogo: React.FC = () => (
  <Space style={{ margin: "0 0 20px 0" }}>
    <Logo style={{ width: 50 }} />
    <Typography.Title level={2} style={{ margin: 0, marginLeft: 10 }}>
      Acid House Store
    </Typography.Title>
  </Space>
);

const LoginPage: React.FC = () => {
  useTitle("Login");

  return (
    <Row justify="center" align="middle" style={{ height: "100vh" }}>
      <Card style={{ width: 400 }}>
        <Row justify="center" align="middle">
          <LoginLogo />
          <Form />
        </Row>
      </Card>
    </Row>
  );
};

export default LoginPage;
