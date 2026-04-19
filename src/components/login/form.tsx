import React, { useState } from "react";
import AuthService from "../../services/auth.service";
import useActionDispatcher from "../../hooks/useActionDispatcher";
import { setAccessToken as setAccessTokenAction } from "../../redux/reducers/auth.reducer";
import { Alert, Button, Form, Input, Row } from "antd";

const LoginForm: React.FC = () => {
  const setAccessToken = useActionDispatcher(setAccessTokenAction);
  const [error, setError] = useState<string | null>(null);

  const { fetch: login } = AuthService.useLogin({
    onComplete: (data) => {
      setAccessToken(data.accessToken);
    },
    onError: (response) => {
      response && response.status === 401
        ? setError("Невірний email або пароль")
        : setError("Server error");
    },
  });

  return (
    <Form name="basic" layout="vertical" onFinish={login} style={{ width: "100%" }}>
      {error && (
        <Form.Item>
          <Alert message={error} type="error" showIcon />
        </Form.Item>
      )}
      <Form.Item
        label="Email"
        name="email"
        rules={[{ required: true, message: "Email є обов'язковим полем" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Пароль"
        name="password"
        rules={[{ required: true, message: "Password є обов'язковим полем" }]}
      >
        <Input.Password />
      </Form.Item>

      <Row justify="center">
        <Button type="primary" htmlType="submit">
          Увійти
        </Button>
      </Row>
    </Form>
  );
};

export default LoginForm;
