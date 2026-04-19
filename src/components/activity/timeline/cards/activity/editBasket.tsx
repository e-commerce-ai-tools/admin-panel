import { Activity } from "../../../../../entities/Activity";
import React from "react";
import useIdParam from "../../../../../hooks/useIdParam";
import useRedirect from "../../../../../hooks/useRedirect";
import { routes } from "../../../../../router/routes";
import { Card, Space } from "antd";
import { EditOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import Moment from "react-moment";

interface Props {
  activity: Activity;
}

const ActivityCard: React.FC<Props> = ({ activity }) => {
  const id = useIdParam();
  const redirect = useRedirect();

  const openPage = () => {
    redirect(routes.client.basket.replace(":id", id));
  };

  const actions = [
    <Space onClick={openPage}>
      <ShoppingCartOutlined key="ellipsis" /> Корзина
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
      <Card.Meta title="Редагування корзини" description={description} />
    </Card>
  );
};

const editBasketActivityCard = (activity: Activity) => ({
  dot: <EditOutlined style={{ width: 16 }} />,
  children: <ActivityCard activity={activity} />,
});

export default editBasketActivityCard;
