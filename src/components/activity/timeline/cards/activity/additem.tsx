import { Activity } from "../../../../../entities/Activity";
import React from "react";
import { Card, Space } from "antd";
import { PlusCircleOutlined, ShoppingCartOutlined, TagOutlined } from "@ant-design/icons";
import useRedirect from "../../../../../hooks/useRedirect";
import { routes } from "../../../../../router/routes";
import { formatDatetime } from "../../../../common/Datetime";

interface Props {
  activity: Activity;
}

const ActivityCard: React.FC<Props> = ({ activity }) => {
  const redirect = useRedirect();

  const openProduct = () => {
    redirect(routes.product.edit.replace(":id", activity.payload?.product as string));
  };

  const openBasket = () => {
    redirect(routes.client.basket.replace(":id", activity.client));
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
      {formatDatetime(activity.createdAt)}
    </>
  );

  return (
    <Card size="small" actions={actions}>
      <Card.Meta title="Додано продукцію до корзини" description={description} />
    </Card>
  );
};

const addItemActivityCard = (activity: Activity) => ({
  dot: <PlusCircleOutlined style={{ width: 16 }} />,
  children: <ActivityCard activity={activity} />,
});

export default addItemActivityCard;
