import React from "react";
import useTitle from "../../../hooks/useTitle";
import Header from "./header";
import { useForm } from "antd/es/form/Form";
import Content from "./content";
import useCreateProduct from "../../../graphql/requests/product/create-product.mutation";

const CreateProduct: React.FunctionComponent = () => {
  useTitle("Створення продукції");

  const [form] = useForm();
  const { create, loading } = useCreateProduct();

  return (
    <>
      <Header saving={loading} onSubmit={form.submit} />
      <Content form={form} save={create} />
    </>
  );
};

export default CreateProduct;
