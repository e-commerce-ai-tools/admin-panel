import React from "react";
import usePagination from "../../../../hooks/usePagination";
import { Select } from "antd";
import useHidden from "../../../../hooks/filter/useHidden";
import { combine } from "../../../../utils/combine";

const HiddenFilter: React.FC = () => {
  const [value, setValue] = useHidden();
  const { clear } = usePagination();
  return (
    <Select
      placeholder="Все"
      defaultValue={value as string}
      value={value as string}
      onChange={combine(setValue, clear)}
      style={{ width: 200 }}
      allowClear
    >
      <Select.Option key="1" value="false">
        Не приховані
      </Select.Option>
      <Select.Option key="2" value="true">
        Приховані
      </Select.Option>
    </Select>
  );
};

export default HiddenFilter;
