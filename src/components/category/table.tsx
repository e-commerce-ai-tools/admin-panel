import React from "react";
import { Space, Table } from "antd";
import { Category } from "../../entities/Category";
import EditButton from "../common/buttons/EditButton";
import { routes } from "../../router/routes";
import usePagination from "../../hooks/usePagination";
import NotFoundMessage from "../common/messages/NotFoundMessage";
import { UnorderedListOutlined } from "@ant-design/icons";
import { generatePath } from "react-router-dom";
import LinkButton from "../common/buttons/LinkButton";
import isEmpty from "lodash.isempty";
import { formatDatetime } from "../common/Datetime";

const columns = [
  {
    title: "Назва",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Дата створення",
    dataIndex: "createdAt",
    key: "createdAt",
    align: "right" as const,
    render: formatDatetime,
  },
  {
    title: "Дата оновлення",
    dataIndex: "updatedAt",
    key: "updatedAt",
    align: "right" as const,
    render: formatDatetime,
  },
  {
    dataIndex: "id",
    key: "action",
    align: "right" as const,
    render: (id: string) => (
      <Space>
        <EditButton id={id} route={routes.category.edit} />

        <LinkButton
          icon={<UnorderedListOutlined />}
          route={generatePath(routes.category.products, { id })}
        >
          Продукція
        </LinkButton>
      </Space>
    ),
  },
];

interface Props {
  categories?: Category[];
  loading: boolean;
  total?: number;
}

const ClientTable: React.FunctionComponent<Props> = ({ categories, loading, total }) => {
  const { pagination, setPagination } = usePagination();

  const isFirstPage = pagination.page === 1;
  const isCategoriesEmpty = isEmpty(categories);

  if (!isFirstPage && isCategoriesEmpty) {
    return <NotFoundMessage />;
  }

  return (
    <Table
      rowKey="id"
      loading={loading}
      columns={columns}
      dataSource={categories}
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

export default ClientTable;
