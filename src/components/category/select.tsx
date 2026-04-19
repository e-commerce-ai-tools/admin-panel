import React from "react";
import { useCategories } from "../../graphql/requests/category/all.query";
import { Select } from "antd";

interface Props {
  defaultValue?: string;
  value?: string;
  onChange?: (value?: string) => void;
  width?: number | string;
}

const CategorySelect: React.FC<Props> = ({
  defaultValue,
  value,
  onChange,
  width = "auto",
}) => {
  const { data, loading, error } = useCategories();

  return (
    <Select
      placeholder="Категорія.."
      defaultValue={defaultValue}
      value={value}
      onChange={onChange}
      loading={loading}
      disabled={!!error}
      style={{ width }}
      allowClear
    >
      {data &&
        data.categories.map((category) => (
          <Select.Option key={category.id} value={category.id}>
            {category.name}
          </Select.Option>
        ))}
    </Select>
  );
};

export default CategorySelect;
