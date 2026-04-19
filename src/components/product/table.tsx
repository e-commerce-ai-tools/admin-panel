import React from "react";
import { Space, Table, Tag } from "antd";
import usePagination from "../../hooks/usePagination";
import NotFoundMessage from "../common/messages/NotFoundMessage";
import { routes } from "../../router/routes";
import { Category } from "../../entities/Category";
import { AppstoreOutlined, EditOutlined } from "@ant-design/icons";
import LinkButton from "../common/buttons/LinkButton";
import { generatePath, Link } from "react-router-dom";
import { Product } from "../../entities/product/Product";
import isEmpty from "lodash.isempty";
import { formatCurrency } from "../../utils/currency";
import { formatDatetime } from "../common/Datetime";

const columns = [
  {
    title: "Назва",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Категорія",
    dataIndex: "category",
    key: "category",
    render: ({ id, name }: Category) => (
      <Link to={generatePath(routes.category.products, { id })}>
        <Tag color="blue">{name}</Tag>
      </Link>
    ),
  },
  {
    title: "Ціна",
    dataIndex: "price",
    key: "price",
    align: "right" as const,
    render: formatCurrency,
  },
  {
    title: "Кількість",
    dataIndex: "count",
    key: "count",
    align: "right" as const,
  },
  {
    title: "Дата створення",
    dataIndex: "createdAt",
    key: "createdAt",
    align: "right" as const,
    render: formatDatetime,
  },
  {
    dataIndex: "id",
    key: "action",
    align: "right" as const,
    render: (id: string) => (
      <Space>
        <LinkButton
          icon={<EditOutlined />}
          route={generatePath(routes.product.edit, { id })}
        >
          Редагувати
        </LinkButton>

        <LinkButton
          icon={<AppstoreOutlined />}
          route={generatePath(routes.product.warehouse, { id })}
        >
          Склад
        </LinkButton>
      </Space>
    ),
  },
];

interface Props {
  products: Product[];
  loading: boolean;
  total: number;
}

const ProductTable: React.FunctionComponent<Props> = ({ products, loading, total }) => {
  const { pagination, setPagination } = usePagination();

  const isFirstPage = pagination.page === 1;

  if (!loading && !isFirstPage && isEmpty(products)) {
    return <NotFoundMessage />;
  }

  return (
    <Table
      rowKey="id"
      loading={loading}
      columns={columns}
      dataSource={products}
      scroll={{ x: 1300 }}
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

export default ProductTable;
