import React from "react";
import { Client } from "../../entities/Client";
import { Space, Table } from "antd";
import TelegramLink from "../common/buttons/TelegramLink";
import usePagination from "../../hooks/usePagination";
import NotFoundMessage from "../common/messages/NotFoundMessage";
import { routes } from "../../router/routes";
import { ClockCircleOutlined, DatabaseOutlined } from "@ant-design/icons";
import LinkButton from "../common/buttons/LinkButton";
import ShoppingCartOutlined from "@ant-design/icons/lib/icons/ShoppingCartOutlined";
import { formatDatetime } from "../common/Datetime";
import isEmpty from "lodash.isempty";
import dayjs from "dayjs";

const columns = [
  {
    title: "Telegram ID",
    dataIndex: "telegramId",
    key: "telegramId",
  },
  {
    title: "ПІБ",
    dataIndex: "fullName",
    key: "fullName",
  },
  {
    title: "Username",
    dataIndex: "username",
    key: "username",
    render: (username?: string) => <TelegramLink username={username} />,
  },
  {
    title: "Дата створення",
    dataIndex: "createdAt",
    key: "createdAt",
    align: "right" as const,
    render: formatDatetime,
  },
  {
    title: "Дата останньої активності",
    dataIndex: "updatedAt",
    key: "updatedAt",
    align: "right" as const,
    render: formatDatetime,
  },
  {
    dataIndex: "id",
    key: "action",
    align: "right" as const,
    render: (id: string) => {
      const startDate = dayjs().subtract(7, "days").format("YYYY-MM-DD");
      const endDate = dayjs().format("YYYY-MM-DD");
      const dateRange = `?startDate=${startDate}&endDate=${endDate}`;
      return (
        <Space>
          <LinkButton
            icon={<ClockCircleOutlined />}
            route={routes.client.activity.replace(":id", id) + dateRange}
          >
            Активність
          </LinkButton>
          <LinkButton
            icon={<ShoppingCartOutlined />}
            route={routes.client.basket.replace(":id", id)}
          >
            Корзина
          </LinkButton>
          <LinkButton
            icon={<DatabaseOutlined />}
            route={routes.client.order.replace(":id", id)}
          >
            Замовлення
          </LinkButton>
        </Space>
      );
    },
  },
];

interface Props {
  clients?: Client[];
  loading: boolean;
  total?: number;
}

const ClientTable: React.FunctionComponent<Props> = ({ clients, loading, total }) => {
  const { pagination, setPagination } = usePagination();

  const isFirstPage = pagination.page === 1;

  if (!isFirstPage && isEmpty(clients)) {
    return <NotFoundMessage />;
  }

  return (
    <Table
      rowKey="id"
      loading={loading}
      columns={columns}
      dataSource={clients}
      pagination={{
        total,
        pageSize: pagination.perPage,
        current: pagination.page,
        showSizeChanger: true,
        onChange: (page, perPage) => {
          setPagination({ page, perPage });
        },
      }}
    />
  );
};

export default ClientTable;
