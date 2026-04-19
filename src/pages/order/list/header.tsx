import React from "react";
import { PageHeader } from "@ant-design/pro-components";
import AppHeader from "../../../layout/AppHeader";
import DateRangeFilter from "../../../components/common/filters/DateRangeFilter";
import ClientFilter from "../../../components/common/filters/ClientFilter";
import RefreshButton from "../../../components/common/buttons/RefreshButton";

const Header: React.FC = () => {
  return (
    <>
      <AppHeader>
        <PageHeader
          title="Замовлення"
          extra={[
            <ClientFilter key="client" />,
            <DateRangeFilter key="dateRange" />,
            <RefreshButton refresh={() => {}} />,
          ]}
        />
      </AppHeader>
    </>
  );
};

export default Header;
