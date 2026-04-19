import React from "react";
import useTitle from "../../../hooks/useTitle";
import Header from "./header";
import Content from "./content";
import { useForm } from "antd/es/form/Form";
import { useCreatePackage } from "../../../graphql/requests/package/create.mutation";
import { IPackage, Package } from "../../../entities/Package";

const CreatePackage: React.FC = () => {
  useTitle("Створення пакування");

  const [form] = useForm();
  const [save, { loading }] = useCreatePackage();

  const handleSave = (packageData: IPackage) =>
    save({
      variables: { package: Package.dto(packageData) },
    });

  return (
    <>
      <Header saving={loading} onSubmit={form.submit} />
      <Content save={handleSave} form={form} />
    </>
  );
};

export default CreatePackage;
