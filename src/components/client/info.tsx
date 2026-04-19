import React from "react";
import { Descriptions } from "antd";
import { Client } from "../../entities/Client";
import TelegramLink from "../common/buttons/TelegramLink";
import { formatDatetime } from "../common/Datetime";

interface Props {
  client?: Client;
}

const ClientInfo: React.FC<Props> = ({ client }) => {
  return client ? (
    <Descriptions size="small" column={2}>
      <Descriptions.Item label="ID">{client.id}</Descriptions.Item>
      <Descriptions.Item label="Telegram ID">{client.telegramId}</Descriptions.Item>
      <Descriptions.Item label="ПІБ">{client.fullName}</Descriptions.Item>
      <Descriptions.Item label="Username">
        <TelegramLink username={client.username} />
      </Descriptions.Item>
      <Descriptions.Item label="Дата створення">
        {formatDatetime(client.createdAt)}
      </Descriptions.Item>
      <Descriptions.Item label="Дата останньої активності">
        {formatDatetime(client.updatedAt)}
      </Descriptions.Item>
    </Descriptions>
  ) : (
    <></>
  );
};

export default ClientInfo;
