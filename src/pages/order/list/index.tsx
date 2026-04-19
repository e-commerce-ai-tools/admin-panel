import React, { useState } from "react";
import useTitle from "../../../hooks/useTitle";
import { useMutation, useQuery } from "@apollo/client";
import {
  GET_ADMIN_ORDERS,
  UPDATE_ORDER_STATUS,
} from "../../../services/order.service";
import { IOrder, OrderStatus } from "../../../entities/Order";
import usePagination from "../../../hooks/usePagination";
import { List, Skeleton, Select, Card, message, DatePicker, Space } from "antd";
import Datetime from "../../../components/common/Datetime";
import { StringParam, useQueryParam } from "use-query-params";
import dayjs from "dayjs";

const { Option } = Select;
const { RangePicker } = DatePicker;

const OrderStatusEditor = ({ order }: { order: IOrder }) => {
  const [updateStatus, { loading }] = useMutation(UPDATE_ORDER_STATUS, {
    onCompleted: () => message.success("Статус оновлено"),
    onError: (err) => message.error(err.message),
  });

  const handleStatusChange = (newStatus: OrderStatus) => {
    updateStatus({
      variables: {
        orderId: order.id,
        newStatus,
      },
    });
  };

  return (
    <Select
      value={order.status}
      onChange={handleStatusChange}
      loading={loading}
      style={{ width: 150 }}
    >
      {Object.values(OrderStatus).map((s) => (
        <Option key={s} value={s}>
          {s}
        </Option>
      ))}
    </Select>
  );
};

const OrderList = () => {
  useTitle("Замовлення");

  const { pagination, setPagination } = usePagination();
  const [clientId] = useQueryParam("client", StringParam);
  const [status, setStatus] = useQueryParam("status", StringParam);
  const [startDate, setStartDate] = useQueryParam("startDate", StringParam);
  const [endDate, setEndDate] = useQueryParam("endDate", StringParam);
  const [meta, setMeta] = useState({ total: 0 });

  const filter: { client?: string; status?: string; startDate?: string; endDate?: string } = {};
  if (clientId) filter.client = clientId;
  if (status) filter.status = status;
  if (startDate) filter.startDate = startDate;
  if (endDate) filter.endDate = endDate;

  const { loading, error, data } = useQuery(GET_ADMIN_ORDERS, {
    variables: {
      pagination,
      filter,
    },
    onCompleted: (data) => {
      if (data?.meta) {
        setMeta(data.meta);
      }
    },
  });

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  const handleDateRangeChange = (dates: any, dateStrings: [string, string]) => {
    setStartDate(dateStrings[0] || undefined);
    setEndDate(dateStrings[1] || undefined);
  };

  const currentDates: [dayjs.Dayjs | null, dayjs.Dayjs | null] = (startDate && endDate)
    ? [dayjs(startDate), dayjs(endDate)]
    : [null, null];

  return (
    <Card>
      <List
        className="demo-loadmore-list"
        loading={loading}
        itemLayout="horizontal"
        header={
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
            <h2>{clientId ? `Замовлення клієнта` : "Всі замовлення"}</h2>
            <Space>
              <Select
                placeholder="Фільтрувати за статусом"
                onChange={(value) => setStatus(value)}
                value={status}
                style={{ width: 200 }}
                allowClear
              >
                {Object.values(OrderStatus).map((s) => (
                  <Option key={s} value={s}>
                    {s}
                  </Option>
                ))}
              </Select>
              <RangePicker
                value={currentDates[0] && currentDates[1] ? currentDates : null}
                onChange={handleDateRangeChange}
                format="YYYY-MM-DD"
                allowClear
              />
            </Space>
          </div>
        }
        dataSource={data?.orders}
        pagination={{
          total: meta.total,
          pageSize: pagination.perPage,
          current: pagination.page,
          showSizeChanger: true,
          pageSizeOptions: ["10", "15", "20", "50"],
          onChange: (page, perPage) => {
            setPagination({ page, perPage });
          },
        }}
        renderItem={(item: IOrder) => (
          <List.Item actions={[<OrderStatusEditor order={item} />]}>
            <Skeleton avatar title={false} loading={loading} active>
              <List.Item.Meta
                title={`Замовлення №${item.id.substring(item.id.length - 6)}`}
                description={
                  <>
                    Клієнт: {item.client.firstName} {item.client.lastName}
                  </>
                }
              />
              <div>
                <p>
                  <strong>Сума:</strong> {item.totalAmount}
                </p>
                <p>
                  <strong>Створено:</strong>{" "}
                  <Datetime>{new Date(item.createdAt)}</Datetime>
                </p>
              </div>
            </Skeleton>
          </List.Item>
        )}
      />
    </Card>
  );
};

export default OrderList;
