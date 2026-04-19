import React from "react";
import { Table } from "antd";
import EditButton from "../common/buttons/EditButton";
import { routes } from "../../router/routes";
import usePagination from "../../hooks/usePagination";
import NotFoundMessage from "../common/messages/NotFoundMessage";
import { Package } from "../../entities/Package";
import isEmpty from "lodash.isempty";
import { formatDatetime } from "../common/Datetime";

const columns = [
  {
    title: "Назва",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Кількість",
    dataIndex: "totalCount",
    key: "totalCount",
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
    render: (id: string) => <EditButton id={id} route={routes.package.edit} />,
  },
];

interface Props {
  packages?: Package[];
  loading: boolean;
  total?: number;
}

const PackageTable: React.FunctionComponent<Props> = ({ packages, loading, total }) => {
  const { pagination, setPagination } = usePagination();

  const isFirstPage = pagination.page === 1;

  if (!isFirstPage && isEmpty(packages)) {
    return <NotFoundMessage />;
  }

  return (
    <Table
      rowKey="id"
      loading={loading}
      columns={columns}
      dataSource={packages}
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

export default PackageTable;
