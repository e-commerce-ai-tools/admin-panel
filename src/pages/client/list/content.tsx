import React from "react";
import Table from "../../../components/client/table";
import AppContent from "../../../layout/AppContent";
import { Client } from "../../../entities/Client";
import { ApolloError } from "@apollo/client";
import ServerErrorMessage from "../../../components/common/messages/ServerErrorMessage";

interface Props {
  clients?: Client[];
  loading: boolean;
  error?: ApolloError;
  total?: number;
}

const Content: React.FC<Props> = ({ clients, loading, error, total }) => (
  <AppContent>
    {error ? (
      <ServerErrorMessage />
    ) : (
      <Table clients={clients} total={total} loading={loading} />
    )}
  </AppContent>
);

export default Content;
