import React from "react";
import useTitle from "../../../hooks/useTitle";
import Header from "./header";
import { useProduct } from "../../../graphql/requests/product/product.query";
import useIdParam from "../../../hooks/useIdParam";
import Content from "./content";

const ProductWarehouse: React.FunctionComponent = () => {
  const id = useIdParam();

  const { product, ...result } = useProduct(id);

  useTitle(product?.name);

  return (
    <>
      <Header product={product} />
      <Content product={product} {...result} />
    </>
  );
};

export default ProductWarehouse;
