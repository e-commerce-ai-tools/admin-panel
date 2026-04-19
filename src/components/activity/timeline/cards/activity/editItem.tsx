import { Activity } from "../../../../../entities/Activity";
import React from "react";
import useIdParam from "../../../../../hooks/useIdParam";
import useRedirect from "../../../../../hooks/useRedirect";
import { routes } from "../../../../../router/routes";
import { Card, Space } from "antd";
import { EditOutlined, ShoppingCartOutlined, TagOutlined } from "@ant-design/icons";
import Moment from "react-moment";

interface Props {
  activity: Activity;
}

const ActivityCard: React.FC<Props> = ({ activity }) => {
  const id = useIdParam();
  const redirect = useRedirect();

  const openBasket = () => {
    redirect(routes.client.basket.replace(":id", id));
  };

  const openProduct = () => {
    redirect(routes.product.edit.replace(":id", activity.payload?.product as string));
  };

  const actions = [
    <Space onClick={openProduct}>
      <TagOutlined key="ellipsis" /> Продукція
    </Space>,
    <Space onClick={openBasket}>
      <ShoppingCartOutlined key="ellipsis" /> Корзина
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
      <Card.Meta title="Редагування кількості продукції" description={description} />
    </Card>
  );
};

const editItemActivityCard = (activity: Activity) => ({
  dot: <EditOutlined style={{ width: 16 }} />,
  children: <ActivityCard activity={activity} />,
});

export default editItemActivityCard;
