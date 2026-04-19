import React, { useEffect } from "react";
import useTitle from "../../../hooks/useTitle";
import Header from "./header";
import Content from "./content";
import { useForm } from "antd/es/form/Form";
import useIdParam from "../../../hooks/useIdParam";
import { useDeleteProduct } from "../../../graphql/requests/product/delete-product.mutation";
import { useProduct } from "../../../graphql/requests/product/product.query";
import { ISingleOptionProduct } from "../../../entities/product/SingleOptionProduct";
import { IMultipleOptionsProduct } from "../../../entities/product/MultipleOptionsProduct";
import { ProductFactory } from "../../../entities/product/Product";
import useUpdateProduct from "../../../graphql/requests/product/update-product.mutation";

const EditProduct: React.FC = () => {
  useTitle("Редагування продукції");

  const [form] = useForm();
  const id = useIdParam();

  const { product, loading, error, refetch } = useProduct(id);

  useEffect(() => {
    loading || form.setFieldsValue(ProductFactory.plain(product));
  }, [product, loading, form]);

  const [onDelete, { loading: deleting }] = useDeleteProduct(id);
  const { update, loading: updateLoading } = useUpdateProduct(id);

  const handleSave = (productData: ISingleOptionProduct | IMultipleOptionsProduct) => {
    update(productData).then(() => refetch({ id }));
  };

  return (
    <>
      <Header
        onDelete={onDelete}
        onSubmit={form.submit}
        loading={loading}
        saving={updateLoading}
        hasError={!!error}
        deleting={deleting}
        canBeDeleted={true}
      />
      <Content
        onSave={handleSave}
        loading={loading}
        form={form}
        product={product}
        error={error}
      />
    </>
  );
};

export default EditProduct;
