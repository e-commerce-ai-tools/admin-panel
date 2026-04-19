import React from "react";
import { requiredValidator } from "../../../utils/validators/common.validator";
import { Form, Input } from "antd";

const NameInput: React.FC = () => (
  <Form.Item name="name" label="Назва" rules={[requiredValidator("Назва")]}>
    <Input placeholder="Назва.." />
  </Form.Item>
);

export default NameInput;
