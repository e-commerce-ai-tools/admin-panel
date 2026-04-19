import React from "react";
import Table from "../../../components/product/table";
import AppContent from "../../../layout/AppContent";
import { ApolloError } from "@apollo/client";
import ServerErrorMessage from "../../../components/common/messages/ServerErrorMessage";
import { Product } from "../../../entities/product/Product";

interface Props {
  products: Product[];
  loading: boolean;
  error?: ApolloError;
  total: number;
}

const Content: React.FC<Props> = ({ error, ...result }) => (
  <AppContent>
    {error && <ServerErrorMessage />}
    {!error && <Table {...result} />}
  </AppContent>
);

export default Content;
