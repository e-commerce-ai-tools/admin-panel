import React from "react";
import useTitle from "../../../hooks/useTitle";
import { useForm } from "antd/es/form/Form";
import useIdParam from "../../../hooks/useIdParam";
import Header from "./header";
import Content from "./content";
import { usePackage } from "../../../graphql/requests/package/one.query";
import { useDeletePackage } from "../../../graphql/requests/package/delete.mutation";
import { useUpdatePackage } from "../../../graphql/requests/package/update.mutation";
import { IPackage, Package } from "../../../entities/Package";

const EditPackage: React.FC = () => {
  useTitle("Редагування пакування");

  const [form] = useForm();
  const id = useIdParam();

  const { data, loading, error } = usePackage(id);
  const [onDelete, { loading: deleting }] = useDeletePackage(id);
  const [save, { loading: saving }] = useUpdatePackage();

  const onSave = (packageData: IPackage) => {
    return save({
      variables: { id, package: Package.dto(packageData) },
    });
  };

  return (
    <>
      <Header
        onDelete={onDelete}
        onSubmit={form.submit}
        loading={loading}
        saving={saving}
        hasError={!!error}
        deleting={deleting}
        canBeDeleted={true}
      />
      <Content
        onSave={onSave}
        loading={loading}
        form={form}
        package={data && Package.of(data.package)}
        error={error}
      />
    </>
  );
};

export default EditPackage;
