import React from "react";
import AppContent from "../../../layout/AppContent";
import { FormInstance, Spin } from "antd";
import { ApolloError } from "@apollo/client";
import ServerErrorMessage from "../../../components/common/messages/ServerErrorMessage";
import { is404 } from "../../../utils/http";
import NotFoundMessage from "../../../components/common/messages/NotFoundMessage";
import { IProduct, Product } from "../../../entities/product/Product";
import ProductForm from "../../../components/product/form";

interface Props {
  form: FormInstance;
  loading: boolean;
  error?: ApolloError;
  product?: Product;
  onSave: (product: IProduct) => void;
}

const Content: React.FC<Props> = ({ loading, error, ...props }) => {
  if (loading) {
    return <Spin size="large" style={{ marginTop: 25 }} />;
  }

  return (
    <AppContent>
      {error && !is404(error) && <ServerErrorMessage />}
      {error && is404(error) && <NotFoundMessage />}
      {props.product && <ProductForm {...props} />}
    </AppContent>
  );
};

export default Content;
