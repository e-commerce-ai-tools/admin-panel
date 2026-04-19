import React from "react";
import { Button } from "antd";
import useRedirect from "../../../../hooks/useRedirect";
import { routes } from "../../../../router/routes";
import { EditOutlined } from "@ant-design/icons";

interface Props {
  product: string;
}

const ProductButton: React.FC<Props> = ({ product }) => {
  const redirect = useRedirect();

  return (
    <Button
      icon={<EditOutlined />}
      onClick={() => redirect(routes.product.edit.replace(":id", product))}
    >
      Редагувати продукцію
    </Button>
  );
};

export default ProductButton;
