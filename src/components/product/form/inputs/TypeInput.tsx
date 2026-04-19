import React from "react";
import { Form, Select } from "antd";
import { requiredValidator } from "../../../../utils/validators/common.validator";
import { ProductTypes } from "../../../../entities/product/Product";

const TypeInput: React.FC = () => {
  const form = Form.useFormInstance();
  return (
    <Form.Item name="type" label="Тип" rules={[requiredValidator("Тип")]}>
      <Select
        placeholder="Тип.."
        defaultValue={ProductTypes.SINGLE_OPTION_PRODUCT}
        disabled={form.getFieldValue("id")}
      >
        <Select.Option
          key={ProductTypes.SINGLE_OPTION_PRODUCT}
          value={ProductTypes.SINGLE_OPTION_PRODUCT}
        >
          Одна опція
        </Select.Option>
        <Select.Option
          key={ProductTypes.MULTIPLE_OPTIONS_PRODUCT}
          value={ProductTypes.MULTIPLE_OPTIONS_PRODUCT}
        >
          Декілька опцій
        </Select.Option>
      </Select>
    </Form.Item>
  );
};

export default TypeInput;
