import React from "react";
import { Activity } from "../../../../../entities/Activity";
import { Card } from "antd";
import Moment from "react-moment";
import { InfoCircleOutlined } from "@ant-design/icons";

const infoActivityCard = (activity: Activity) => ({
  dot: <InfoCircleOutlined style={{ width: 16 }} />,
  children: (
    <Card size="small">
      <Card.Meta
        title="Перегляд інформації про оплату і досткавку"
        description={
          <Moment format="hh:mm:ss">{activity.createdAt.toISOString()}</Moment>
        }
      />
    </Card>
  ),
});

export default infoActivityCard;
