import React from "react";
import AppContent from "../../../layout/AppContent";
import Table from "../../../components/package/table";
import { ApolloError } from "@apollo/client";
import ServerErrorMessage from "../../../components/common/messages/ServerErrorMessage";
import { Package } from "../../../entities/Package";

interface Props {
  packages?: Package[];
  loading: boolean;
  error?: ApolloError;
  total?: number;
}

const Content: React.FC<Props> = ({ packages, loading, error, total }) => (
  <AppContent>
    {error ? (
      <ServerErrorMessage />
    ) : (
      <Table packages={packages} loading={loading} total={total} />
    )}
  </AppContent>
);

export default Content;
