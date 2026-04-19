import React from "react";
import usePagination from "../../../../hooks/usePagination";
import useCategory from "../../../../hooks/filter/useCategory";
import CategorySelect from "../../../category/select";

const CategoryFilter: React.FC = () => {
  const [value, setValue] = useCategory();
  const { clear } = usePagination();

  return (
    <CategorySelect
      width={200}
      defaultValue={value as string | undefined}
      value={value as string | undefined}
      onChange={(value) => {
        setValue(value === "" ? undefined : value);
        clear();
      }}
    />
  );
};

export default CategoryFilter;
