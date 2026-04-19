import React from "react";
import usePagination from "../../../../hooks/usePagination";
import ClientSelect from "../../../client/select";
import useClient from "../../../../hooks/filter/useClient";

const ClientFilter: React.FC = () => {
  const [value, setValue] = useClient();
  const { clear } = usePagination();

  return (
    <ClientSelect
      width={200}
      defaultValue={value as string | undefined}
      onSelect={(value) => {
        setValue(value === "" ? undefined : value);
        clear();
      }}
    />
  );
};

export default ClientFilter;
