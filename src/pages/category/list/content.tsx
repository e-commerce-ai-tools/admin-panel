import React from "react";
import Table from "../../../components/category/table";
import AppContent from "../../../layout/AppContent";
import { ApolloError } from "@apollo/client";
import ServerErrorMessage from "../../../components/common/messages/ServerErrorMessage";
import { Category } from "../../../entities/Category";

interface Props {
  categories?: Category[];
  loading: boolean;
  error?: ApolloError;
  total?: number;
}

const Content: React.FC<Props> = ({ categories, loading, error, total }) => (
  <AppContent>
    {error ? (
      <ServerErrorMessage />
    ) : (
      <Table categories={categories} loading={loading} total={total} />
    )}
  </AppContent>
);

export default Content;
