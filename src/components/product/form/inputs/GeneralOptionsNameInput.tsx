import React from "react";
import { requiredValidator } from "../../../../utils/validators/common.validator";
import { Form, Input } from "antd";

const GeneralOptionsNameInput: React.FC = () => (
  <Form.Item
    preserve={false}
    name="generalOptionsName"
    label="Загальна назва опцій"
    rules={[requiredValidator("Загальна назва опцій")]}
  >
    <Input placeholder="Загальна назва опцій.." />
  </Form.Item>
);

export default GeneralOptionsNameInput;
