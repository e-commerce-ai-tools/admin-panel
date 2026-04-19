import { Activity } from "../../../../../entities/Activity";
import React from "react";
import { Card } from "antd";
import { MenuOutlined } from "@ant-design/icons";
import Moment from "react-moment";

interface Props {
  activity: Activity;
}

const ActivityCard: React.FC<Props> = ({ activity }) => {
  const description = (
    <Moment format="hh:mm:ss">{activity.createdAt.toISOString()}</Moment>
  );

  return (
    <Card size="small">
      <Card.Meta title="Перегляд меню" description={description} />
    </Card>
  );
};

const menuActivityCard = (activity: Activity) => ({
  dot: <MenuOutlined style={{ width: 16 }} />,
  children: <ActivityCard activity={activity} />,
});

export default menuActivityCard;
