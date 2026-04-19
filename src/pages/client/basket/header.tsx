import { Client } from "../../../entities/Client";
import React from "react";
import AppHeader from "../../../layout/AppHeader";
import { PageHeader } from "@ant-design/pro-components";
import OrderButton from "../../../components/common/buttons/OrderButton";
import ClientInfo from "../../../components/client/info";
import ActivityButton from "../../../components/common/buttons/ActivityButton";

interface Props {
  client?: Client;
}

const Header: React.FC<Props> = ({ client }) => {
  return (
    <>
      <AppHeader>
        <PageHeader
          title="Корзина"
          extra={[
            <ActivityButton key="activity" client={client?.id as string} />,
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
