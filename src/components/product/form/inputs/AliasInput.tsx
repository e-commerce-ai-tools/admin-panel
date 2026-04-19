import React from "react";
import { requiredValidator } from "../../../../utils/validators/common.validator";
import { Form, Input } from "antd";

const AliasInput: React.FC = () => (
  <Form.Item name="alias" label="Псевдонім" rules={[requiredValidator("Псевдонім")]}>
    <Input placeholder="Псевдонім.." />
  </Form.Item>
);

export default AliasInput;
