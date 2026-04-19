import React from "react";
import { Table } from "antd";
import { routes } from "../../router/routes";
import { Basket } from "../../entities/Basket";
import { Product } from "../../entities/Product";
import { EyeOutlined } from "@ant-design/icons";
import LinkButton from "../common/buttons/LinkButton";

const columns = [
  {
    title: "Назва",
    dataIndex: "product",
    key: "product",
    render: (product: Product) => product.name,
  },
  {
    title: "Кількість",
    dataIndex: "count",
    key: "count",
    align: "right" as const,
  },
  {
    title: "Опція",
    dataIndex: "option",
    key: "option",
    align: "right" as const,
  },
  {
    dataIndex: "product",
    key: "action",
    align: "right" as const,
    render: (product: Product) => (
      <LinkButton
        icon={<EyeOutlined />}
        route={routes.product.edit.replace(":id", product.id)}
      >
        Переглянути
      </LinkButton>
    ),
  },
];

interface Props {
  basket?: Basket;
  loading: boolean;
}

const BasketTable: React.FunctionComponent<Props> = ({ basket, loading }) => (
  <Table
    rowKey="id"
    columns={columns}
    loading={loading}
    dataSource={basket?.items}
    pagination={false}
  />
);

export default BasketTable;
