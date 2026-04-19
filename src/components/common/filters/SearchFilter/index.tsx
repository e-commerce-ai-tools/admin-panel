import React from "react";
import { Input } from "antd";
import useSearch from "../../../../hooks/filter/useSearch";
import usePagination from "../../../../hooks/usePagination";

const SearchFilter: React.FC = () => {
  const [value, setValue] = useSearch();
  const { clear } = usePagination();

  return (
    <Input.Search
      key={value}
      defaultValue={value || ""}
      placeholder="Шукати.."
      style={{ width: 200 }}
      onSearch={(value) => {
        setValue(value === "" ? undefined : value);
        clear();
      }}
      allowClear
    />
  );
};

export default SearchFilter;
