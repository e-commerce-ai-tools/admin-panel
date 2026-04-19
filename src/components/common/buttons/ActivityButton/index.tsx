import React from "react";
import { Button } from "antd";
import { routes } from "../../../../router/routes";
import { ClockCircleOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import dayjs from "dayjs";

interface Props {
  client: string;
}

const dateRange = () => `startDate=${startDate()}&endDate=${endDate()}`;
const startDate = () => dayjs().subtract(7, "days").format("YYYY-MM-DD");
const endDate = () => dayjs().format("YYYY-MM-DD");

const path = (client: string) => routes.client.activity.replace(":id", client);
const fullPath = (client: string) => `${path(client)}?${dateRange()}`;

const ActivityButton: React.FC<Props> = ({ client }) => (
  <Link to={fullPath(client)}>
    <Button icon={<ClockCircleOutlined />}>Активність</Button>
  </Link>
);

export default ActivityButton;
