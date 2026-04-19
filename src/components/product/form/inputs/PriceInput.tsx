import React from "react";
import { Form, Input } from "antd";
import { requiredValidator } from "../../../../utils/validators/common.validator";
import { positiveNumberValidator } from "../../../../utils/validators/number.validator";
import { priceValidator } from "../../../../utils/validators/price.validator";

const PriceInput: React.FC = () => (
  <Form.Item
    name="price"
    label="Ціна"
    rules={[
      requiredValidator("Ціна"),
      positiveNumberValidator("Ціна повинна бути більше 0"),
      priceValidator("Невалідний формат ціни"),
    ]}
  >
    <Input type="number" addonAfter="$" min={0} placeholder="Ціна.." />
  </Form.Item>
);

export default PriceInput;
