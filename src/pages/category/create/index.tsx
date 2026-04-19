import React from "react";
import useTitle from "../../../hooks/useTitle";
import Header from "./header";
import Content from "./content";
import { useForm } from "antd/es/form/Form";
import { useCreateCategory } from "../../../graphql/requests/category/create.mutation";
import { ICategory } from "../../../entities/Category";

const CreateCategory: React.FC = () => {
  useTitle("Створення категорії");

  const [form] = useForm();
  const [save, { loading }] = useCreateCategory();

  const handleSave = (category: ICategory) =>
    save({
      variables: { category },
    });

  return (
    <>
      <Header saving={loading} onSubmit={form.submit} />
      <Content save={handleSave} form={form} />
    </>
  );
};

export default CreateCategory;
