import React from "react";
import { PageHeader } from "@ant-design/pro-components";
import AppHeader from "../../../layout/AppHeader";
import ClientInfo from "../../../components/client/info";
import { Client } from "../../../entities/Client";
import DateRangeFilter from "../../../components/common/filters/DateRangeFilter";
import RefreshButton from "../../../components/common/buttons/RefreshButton";
import BasketButton from "../../../components/common/buttons/BasketButton";
import OrderButton from "../../../components/common/buttons/OrderButton";

interface Props {
  client?: Client;
  refresh: () => void;
}

const Header: React.FC<Props> = ({ client, refresh }) => {
  return (
    <>
      <AppHeader>
        <PageHeader
          title="Активність"
          extra={[
            <DateRangeFilter key="dateRange" />,
            <RefreshButton key="refresh" refresh={refresh} />,
            <BasketButton key="basket" client={client?.id as string} />,
            <OrderButton key="order" client={client?.id as string} />,
          ]}
        >
          {client && <ClientInfo client={client} />}
        </PageHeader>
      </AppHeader>
    </>
  );
};

export default Header;
