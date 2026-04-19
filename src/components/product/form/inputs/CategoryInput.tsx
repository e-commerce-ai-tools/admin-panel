import React from "react";
import { Form } from "antd";
import { requiredValidator } from "../../../../utils/validators/common.validator";
import CategorySelect from "../../../category/select";

const CategoryInput: React.FC = () => (
  <Form.Item name="category" label="Категорія" rules={[requiredValidator("Категорія")]}>
    <CategorySelect width="100%" />
  </Form.Item>
);

export default CategoryInput;
