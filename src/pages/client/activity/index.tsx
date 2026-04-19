import React from "react";
import Header from "./header";
import { Client } from "../../../entities/Client";
import useIdParam from "../../../hooks/useIdParam";
import { useClient } from "../../../graphql/requests/client/one.query";
import useTitle from "../../../hooks/useTitle";
import { useActivities } from "../../../graphql/requests/activity/all.query";
import useDateRangeFilter from "../../../hooks/filter/useDateRangeFilter";
import { Activity } from "../../../entities/Activity";
import Content from "./content";

const ClientActivity: React.FC = () => {
  useTitle("Активність");

  const id = useIdParam();
  const { startDate, endDate } = useDateRangeFilter();

  const clientQuery = useClient(id);
  const activitiesQuery = useActivities({ startDate, endDate, client: id });

  const loading = clientQuery.loading || activitiesQuery.loading;
  const error = clientQuery.error || activitiesQuery.error;

  const client = clientQuery.data && Client.of(clientQuery.data.client);
  const activities = (activitiesQuery.data?.activities || []).map(Activity.of);

  return (
    <>
      <Header client={client} refresh={activitiesQuery.refetch} />
      <Content activities={activities} loading={loading} error={error} />
    </>
  );
};

export default ClientActivity;
