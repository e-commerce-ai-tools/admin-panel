import React from "react";
import { Button } from "antd";
import { routes } from "../../../../router/routes";
import { ShoppingCartOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";

interface Props {
  client: string;
}

const BasketButton: React.FC<Props> = ({ client }) => (
  <Link to={routes.client.basket.replace(":id", client)}>
    <Button icon={<ShoppingCartOutlined />}>Корзина</Button>
  </Link>
);

export default BasketButton;
