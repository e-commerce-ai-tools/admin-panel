import { FormInstance, Spin } from "antd";
import { ApolloError } from "@apollo/client";
import React from "react";
import AppContent from "../../../layout/AppContent";
import { is404 } from "../../../utils/http";
import ServerErrorMessage from "../../../components/common/messages/ServerErrorMessage";
import NotFoundMessage from "../../../components/common/messages/NotFoundMessage";
import PackageForm from "../../../components/package/form";
import { IPackage, Package } from "../../../entities/Package";

interface Props {
  form: FormInstance;
  loading: boolean;
  error?: ApolloError;
  package?: Package;
  onSave: (packageData: IPackage) => void;
}

const Content: React.FC<Props> = ({
  form,
  loading,
  error,
  package: packageData,
  onSave,
}) => {
  if (loading) {
    return <Spin size="large" style={{ marginTop: 25 }} />;
  }

  return (
    <AppContent>
      {error && !is404(error as ApolloError) && <ServerErrorMessage />}
      {error && is404(error as ApolloError) && <NotFoundMessage />}
      {!error && <PackageForm form={form} package={packageData} onSave={onSave} />}
    </AppContent>
  );
};

export default Content;
