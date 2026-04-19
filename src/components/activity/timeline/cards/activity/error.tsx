import { Activity } from "../../../../../entities/Activity";
import React from "react";
import { Card } from "antd";
import { WarningOutlined } from "@ant-design/icons";
import { formatDatetime } from "../../../../common/Datetime";

interface Props {
  activity: Activity;
}

const ActivityCard: React.FC<Props> = ({ activity }) => {
  const description = (
    <>
      <p>{activity.payload?.details}</p>
      {formatDatetime(activity.createdAt)}
    </>
  );

  return (
    <Card size="small">
      <Card.Meta title="Помилка" description={description} />
    </Card>
  );
};

const errorActivityCard = (activity: Activity) => ({
  dot: <WarningOutlined style={{ width: 16 }} />,
  color: "red",
  children: <ActivityCard activity={activity} />,
});

export default errorActivityCard;
