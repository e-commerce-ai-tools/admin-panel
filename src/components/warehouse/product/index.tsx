import React from "react";
import { Product, ProductTypes } from "../../../entities/product/Product";
import FormContainer from "../../common/FormContainer";
import { SingleOptionProduct } from "../../../entities/product/SingleOptionProduct";
import { Card, Descriptions, List } from "antd";
import { MultipleOptionsProduct } from "../../../entities/product/MultipleOptionsProduct";

interface Props {
  product: Product;
}

const ProductWarehouse: React.FC<Props> = ({ product }) => {
  const render = () => {
    if (product.type === ProductTypes.SINGLE_OPTION_PRODUCT) {
      const singleOptionProduct = product as SingleOptionProduct;
      return (
        <Card title="Склад">
          <Descriptions bordered column={1}>
            <Descriptions.Item label="Кількість на складі">
              {singleOptionProduct.warehouse}
            </Descriptions.Item>
          </Descriptions>
        </Card>
      );
    }

    if (product.type === ProductTypes.MULTIPLE_OPTIONS_PRODUCT) {
      const multipleOptionsProduct = product as MultipleOptionsProduct;
      return (
        <Card title="Склад">
          <List
            itemLayout="horizontal"
            dataSource={multipleOptionsProduct.options}
            renderItem={(option) => (
              <List.Item>
                <List.Item.Meta
                  title={option.name}
                  description={`Кількість: ${option.warehouse}`}
                />
              </List.Item>
            )}
          />
        </Card>
      );
    }

    return <></>;
  };

  return <FormContainer>{render()}</FormContainer>;
};

export default ProductWarehouse;
