import { Activity } from "../../../../../entities/Activity";
import React from "react";
import { Card, Space } from "antd";
import { DatabaseOutlined, UnorderedListOutlined } from "@ant-design/icons";
import useRedirect from "../../../../../hooks/useRedirect";
import { routes } from "../../../../../router/routes";
import { formatDatetime } from "../../../../common/Datetime";

interface Props {
  activity: Activity;
}

const ActivityCard = ({ activity }: Props) => {
  const redirect = useRedirect();

  const openPage = () => {
    const data = `?isHidden=false&page=${activity.payload?.page}&perPage=${activity.payload?.perPage}`;
    redirect(routes.category.list + data);
  };

  const actions = [
    <Space onClick={openPage}>
      <UnorderedListOutlined key="ellipsis" /> Список категорій
    </Space>,
  ];

  const description = (
    <>
      <p>Сторінка: {activity.payload?.page}</p>
      {formatDatetime(activity.createdAt)}
    </>
  );

  return (
    <Card size="small" actions={actions}>
      <Card.Meta title="Перегляд списку категорій" description={description} />
    </Card>
  );
};

const categoriesActivityCard = (activity: Activity) => ({
  dot: <DatabaseOutlined style={{ width: 16 }} />,
  children: <ActivityCard activity={activity} />,
});

export default categoriesActivityCard;
