import { Activity } from "../../../../../entities/Activity";
import React from "react";
import { Card, Space } from "antd";
import { ProfileOutlined, TagOutlined } from "@ant-design/icons";
import Moment from "react-moment";
import useRedirect from "../../../../../hooks/useRedirect";
import { routes } from "../../../../../router/routes";

interface Props {
  activity: Activity;
}

const ActivityCard: React.FC<Props> = ({ activity }) => {
  const redirect = useRedirect();

  const openPage = () => {
    redirect(routes.product.edit.replace(":id", activity.payload?.product as string));
  };

  const actions = [
    <Space onClick={openPage}>
      <TagOutlined key="ellipsis" /> Продукція
    </Space>,
  ];

  const option =
    activity.payload?.selectedOption === ""
      ? ""
      : ` x ${activity.payload?.selectedOption}`;
  const description = (
    <>
      <p>
        Кількість: {activity.payload?.selectedCount}
        {option}
      </p>
      <Moment format="hh:mm:ss">{activity.createdAt.toISOString()}</Moment>
    </>
  );

  return (
    <Card size="small" actions={actions}>
      <Card.Meta title="Перегляд продукції" description={description} />
    </Card>
  );
};

const productActivityCard = (activity: Activity) => ({
  dot: <ProfileOutlined style={{ width: 16 }} />,
  children: <ActivityCard activity={activity} />,
});

export default productActivityCard;
