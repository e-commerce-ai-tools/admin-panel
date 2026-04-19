import React from "react";
import useTitle from "../../../hooks/useTitle";
import Header from "./header";
import Content from "./content";
import { useForm } from "antd/es/form/Form";
import { useCategory } from "../../../graphql/requests/category/one.query";
import useIdParam from "../../../hooks/useIdParam";
import { Category, ICategory } from "../../../entities/Category";
import { useUpdateCategory } from "../../../graphql/requests/category/update.mutation";
import { useDeleteCategory } from "../../../graphql/requests/category/delete.mutation";

const EditCategory: React.FC = () => {
  useTitle("Редагування категорії");

  const [form] = useForm();
  const id = useIdParam();

  const { data, loading, error } = useCategory(id);
  const [onDelete, { loading: deleting }] = useDeleteCategory(id);
  const [save, { loading: saving }] = useUpdateCategory();

  const onSave = (category: ICategory) =>
    save({
      variables: { id, category },
    });

  return (
    <>
      <Header
        onDelete={onDelete}
        onSubmit={form.submit}
        loading={loading}
        saving={saving}
        hasError={!!error}
        deleting={deleting}
        canBeDeleted={(data && !data.category.isAssigned) as boolean}
      />
      <Content
        onSave={onSave}
        loading={loading}
        form={form}
        category={data && Category.of(data.category)}
        error={error}
      />
    </>
  );
};

export default EditCategory;
