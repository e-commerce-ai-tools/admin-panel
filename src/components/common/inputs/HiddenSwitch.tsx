import React from "react";
import { Form, Space, Switch, Typography } from "antd";

interface Props {
  checked?: boolean;
  onChange?: (value: boolean) => void;
}

const Input: React.FC<Props> = ({ checked, onChange }) => (
  <Space align="center">
    <Typography.Paragraph style={{ margin: 0 }}>
      Приховати для користувачів:
    </Typography.Paragraph>
    <Switch onChange={onChange} checked={checked} />
  </Space>
);

const HiddenSwitch: React.FC = () => (
  <Form.Item name="isHidden" valuePropName="checked" style={{ margin: 0 }}>
    <Input />
  </Form.Item>
);

export default HiddenSwitch;
