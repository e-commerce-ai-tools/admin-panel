import { Activity } from "../../../../../entities/Activity";
import React from "react";
import { Card, Space } from "antd";
import { DatabaseOutlined, UnorderedListOutlined } from "@ant-design/icons";
import Moment from "react-moment";
import useRedirect from "../../../../../hooks/useRedirect";
import { routes } from "../../../../../router/routes";

interface Props {
  activity: Activity;
}

const ActivityCard: React.FC<Props> = ({ activity }) => {
  const redirect = useRedirect();

  const openPage = () => {
    const data = `?isHidden=false&page=${activity.payload?.page}&perPage=${activity.payload?.perPage}&category=${activity.payload?.category}`;
    redirect(routes.product.list + data);
  };

  const actions = [
    <Space onClick={openPage}>
      <UnorderedListOutlined key="ellipsis" /> Список продукції
    </Space>,
  ];

  const description = (
    <>
      <p>Сторінка: {activity.payload?.page}</p>
      <Moment format="hh:mm:ss">{activity.createdAt.toISOString()}</Moment>
    </>
  );

  return (
    <Card size="small" actions={actions}>
      <Card.Meta title="Перегляд списку продукції" description={description} />
    </Card>
  );
};

const productsActivityCard = (activity: Activity) => ({
  dot: <DatabaseOutlined style={{ width: 16 }} />,
  children: <ActivityCard activity={activity} />,
});

export default productsActivityCard;
