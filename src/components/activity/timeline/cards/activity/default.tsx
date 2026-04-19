import { Activity } from "../../../../../entities/Activity";
import React from "react";
import { Card } from "antd";
import Moment from "react-moment";

const defaultActivityCard = (activity: Activity) => {
  const description = (
    <>
      <p>{JSON.stringify(activity.payload)}</p>
      <Moment format="hh:mm:ss">{activity.createdAt.toISOString()}</Moment>
    </>
  );

  return {
    children: (
      <Card size="small">
        <Card.Meta title={activity.type} description={description} />
      </Card>
    ),
  };
};

export default defaultActivityCard;
