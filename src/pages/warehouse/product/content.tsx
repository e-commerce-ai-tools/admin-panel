import React from "react";
import { Product } from "../../../entities/product/Product";
import { ApolloError } from "@apollo/client";
import { Spin } from "antd";
import AppContent from "../../../layout/AppContent";
import { is404 } from "../../../utils/http";
import ServerErrorMessage from "../../../components/common/messages/ServerErrorMessage";
import NotFoundMessage from "../../../components/common/messages/NotFoundMessage";
import ProductWarehouse from "../../../components/warehouse/product";

interface Props {
  product?: Product;
  loading: boolean;
  error?: ApolloError;
}

const Content: React.FC<Props> = ({ product, loading, error }) => {
  if (loading) {
    return <Spin size="large" style={{ marginTop: 25 }} />;
  }

  return (
    <AppContent>
      {error && !is404(error) && <ServerErrorMessage />}
      {error && is404(error) && <NotFoundMessage />}
      {product && <ProductWarehouse product={product} />}
    </AppContent>
  );
};

export default Content;
