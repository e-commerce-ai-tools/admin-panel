import React from "react";
import { Form, Input } from "antd";

const DescriptionInput: React.FC = () => (
  <Form.Item name="description" label="Опис">
    <Input.TextArea placeholder="Опис.." />
  </Form.Item>
);

export default DescriptionInput;
