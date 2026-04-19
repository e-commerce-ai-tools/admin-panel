import React from "react";
import { Button } from "antd";
import useRedirect from "../../../../hooks/useRedirect";
import { routes } from "../../../../router/routes";
import { DatabaseOutlined } from "@ant-design/icons";

interface Props {
  client: string;
}

const OrderButton: React.FC<Props> = ({ client }) => {
  const redirect = useRedirect();

  return (
    <Button
      icon={<DatabaseOutlined />}
      onClick={() => redirect(routes.client.order.replace(":id", client))}
    >
      Замовлення
    </Button>
  );
};

export default OrderButton;
