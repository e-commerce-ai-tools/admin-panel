import { ApolloError } from "@apollo/client";
import React from "react";
import AppContent from "../../../layout/AppContent";
import ServerErrorMessage from "../../../components/common/messages/ServerErrorMessage";
import { is404 } from "../../../utils/http";
import NotFoundMessage from "../../../components/common/messages/NotFoundMessage";
import { Activity } from "../../../entities/Activity";
import ActivityTimeline from "../../../components/activity/timeline";
import { Card, Spin } from "antd";

interface Props {
  activities: Activity[];
  loading: boolean;
  error?: ApolloError;
}

const Content: React.FC<Props> = ({ activities, loading, error }) => {
  if (loading) {
    return <Spin size="large" style={{ marginTop: 25 }} />;
  }

  return (
    <AppContent>
      <Card>
        {error && !is404(error as ApolloError) && <ServerErrorMessage />}
        {error && is404(error as ApolloError) && <NotFoundMessage />}
        {!error && <ActivityTimeline activities={activities} />}
      </Card>
    </AppContent>
  );
};

export default Content;
