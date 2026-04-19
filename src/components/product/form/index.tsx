import React, { useState } from "react";
import { Card, Divider, Form, FormInstance, InputNumber } from "antd";
import {
  IProduct,
  Product,
  ProductFactory,
  ProductType,
  ProductTypes,
} from "../../../entities/product/Product";
import HiddenSwitch from "../../common/inputs/HiddenSwitch";
import FormContainer from "../../common/FormContainer";
import NameInput from "../../common/inputs/NameInput";
import AliasInput from "./inputs/AliasInput";
import DescriptionInput from "./inputs/DescriptionInput";
import CategoryInput from "./inputs/CategoryInput";
import PriceInput from "./inputs/PriceInput";
import TypeInput from "./inputs/TypeInput";
import GeneralOptionsNameInput from "./inputs/GeneralOptionsNameInput";
import OptionsInput from "./inputs/OptionsInput";

interface Props {
  form: FormInstance;
  product?: Product;
  onSave: (category: IProduct) => void;
}

const ProductForm: React.FC<Props> = ({ form, product, onSave }) => {
  const defaultType = product?.type || ProductTypes.SINGLE_OPTION_PRODUCT;
  const [type, setType] = useState<ProductType>(defaultType);

  const onValueChange = (value: any, { type }: IProduct) => setType(type);

  return (
    <Form
      form={form}
      name="basic"
      layout="vertical"
      initialValues={ProductFactory.plain(product)}
      onFinish={onSave}
      onValuesChange={onValueChange}
    >
      <FormContainer>
        <Card>
          <HiddenSwitch />
        </Card>

        <Card>
          <NameInput />
          <AliasInput />
          <DescriptionInput />
          <CategoryInput />
          <PriceInput />
          <TypeInput />
          {type === ProductTypes.SINGLE_OPTION_PRODUCT && (
            <Form.Item
              label="Кількість на складі"
              name="warehouse"
              rules={[{ required: true, message: "Будь ласка, введіть кількість!" }]}
            >
              <InputNumber min={0} style={{ width: "100%" }} />
            </Form.Item>
          )}
        </Card>

        {type === ProductTypes.MULTIPLE_OPTIONS_PRODUCT && (
          <Card>
            <GeneralOptionsNameInput />
            <Divider />
            <OptionsInput />
          </Card>
        )}
      </FormContainer>
    </Form>
  );
};

export default ProductForm;
