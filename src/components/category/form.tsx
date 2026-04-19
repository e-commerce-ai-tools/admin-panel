import React from "react";
import { Card, Form, FormInstance } from "antd";
import { Category, ICategory } from "../../entities/Category";
import FormContainer from "../common/FormContainer";
import HiddenSwitch from "../common/inputs/HiddenSwitch";
import NameInput from "../common/inputs/NameInput";

interface Props {
  form: FormInstance;
  category?: Category;
  onSave: (category: ICategory) => void;
}

const CategoryForm = ({ form, category, onSave }: Props) => {
  return (
    <Form
      form={form}
      name="basic"
      layout="vertical"
      initialValues={category || { isHidden: false }}
      onFinish={onSave}
    >
      <FormContainer>
        <Card>
          <HiddenSwitch />
        </Card>
        <Card>
          <NameInput />
        </Card>
      </FormContainer>
    </Form>
  );
};

export default CategoryForm;
