import React from "react";
import { Activity } from "../../../../../entities/Activity";
import { Card } from "antd";
import Moment from "react-moment";
import { PlayCircleOutlined } from "@ant-design/icons";

const startActivityCard = (activity: Activity) => ({
  dot: <PlayCircleOutlined style={{ width: 16 }} />,
  children: (
    <Card size="small">
      <Card.Meta
        title="Відпралено команду /start"
        description={
          <Moment format="hh:mm:ss">{activity.createdAt.toISOString()}</Moment>
        }
      />
    </Card>
  ),
});

export default startActivityCard;
