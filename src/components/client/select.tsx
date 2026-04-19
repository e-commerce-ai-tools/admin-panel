import React from "react";
import { Select } from "antd";
import { useClients } from "../../graphql/requests/client/all.query";
import { Client } from "../../entities/Client";

interface Props {
  defaultValue?: string;
  onSelect?: (value?: string) => void;
  width?: number | string;
}

const ClientSelect: React.FC<Props> = ({
  defaultValue,
  onSelect = () => {},
  width = "auto",
}) => {
  const { data, loading, error } = useClients();

  const clients = (data?.clients || []).map(Client.of);
  const options = clients.map((client) => ({
    label: client.username || client.fullName || client.telegramId,
    value: client.id,
  }));

  const handleChange = (value?: string) => {
    !value && onSelect(undefined);
  };

  const filterOption = (inputValue: string, option: any) => {
    const search = inputValue.toUpperCase();
    const client = clients.find((client) => client.id === option.value);

    const isValidFullName =
      client && client.fullName && client.fullName.toUpperCase().includes(search);
    const isValidUsername =
      client && client.username && client.username.toUpperCase().includes(search);
    const isValidTelegramId = client && client.telegramId.toUpperCase().includes(search);

    return !!(isValidFullName || isValidUsername || isValidTelegramId);
  };

  return (
    <Select
      loading={loading}
      style={{ width }}
      onChange={handleChange}
      onSelect={onSelect}
      defaultValue={defaultValue}
      filterOption={filterOption}
      placeholder="Клієнт.."
      notFoundContent={null}
      options={options}
      disabled={!!error}
      allowClear
      showSearch
    />
  );
};

export default ClientSelect;
