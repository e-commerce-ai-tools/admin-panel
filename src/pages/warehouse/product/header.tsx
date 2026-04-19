import React from "react";
import AppHeader from "../../../layout/AppHeader";
import { Space, Statistic } from "antd";
import { Product } from "../../../entities/product/Product";
import EditButton from "../../../components/common/buttons/EditButton";
import { routes } from "../../../router/routes";
import useIdParam from "../../../hooks/useIdParam";
import { PageHeader } from "@ant-design/pro-components";

interface Props {
  product?: Product;
}

const Header: React.FC<Props> = ({ product }) => {
  const id = useIdParam();

  return (
    <AppHeader>
      <PageHeader
        title={product?.name}
        extra={
          <Space wrap>
            <EditButton route={routes.product.edit} id={id} />
          </Space>
        }
      >
        {product && (
          <Space wrap size={[60, 10]}>
            <Statistic title="Поточна ціна" prefix="$" value={product.price} />
            <Statistic title="Наявна кількість" value={product.count} />
          </Space>
        )}
      </PageHeader>
    </AppHeader>
  );
};

export default Header;
