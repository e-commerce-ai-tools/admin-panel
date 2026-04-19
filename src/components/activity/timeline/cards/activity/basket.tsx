import { Activity } from "../../../../../entities/Activity";
import React from "react";
import useRedirect from "../../../../../hooks/useRedirect";
import { routes } from "../../../../../router/routes";
import { Card, Space } from "antd";
import { ShoppingCartOutlined } from "@ant-design/icons";
import Moment from "react-moment";
import useIdParam from "../../../../../hooks/useIdParam";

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
    <Moment format="hh:mm:ss">{activity.createdAt.toISOString()}</Moment>
  );

  return (
    <Card size="small" actions={actions}>
      <Card.Meta title="Перегляд корзини" description={description} />
    </Card>
  );
};

const basketActivityCard = (activity: Activity) => ({
  dot: <ShoppingCartOutlined style={{ width: 16 }} />,
  children: <ActivityCard activity={activity} />,
});

export default basketActivityCard;
