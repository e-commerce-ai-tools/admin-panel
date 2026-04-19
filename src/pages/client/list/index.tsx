import React from "react";
import useTitle from "../../../hooks/useTitle";
import Header from "./header";
import Content from "./content";
import { useClients } from "../../../graphql/requests/client/all.query";
import { Client } from "../../../entities/Client";
import usePagination from "../../../hooks/usePagination";
import useClientFilter from "../../../hooks/filter/useClientFilter";

const ClientList: React.FC = () => {
  useTitle("Клієнти");
  const { pagination } = usePagination();
  const filter = useClientFilter();

  const { data, loading, error, refetch } = useClients(pagination, filter);

  return (
    <>
      <Header refresh={refetch} />
      <Content
        clients={data && data.clients.map(Client.of)}
        loading={loading}
        error={error}
        total={data && data.meta.total}
      />
    </>
  );
};

export default ClientList;
