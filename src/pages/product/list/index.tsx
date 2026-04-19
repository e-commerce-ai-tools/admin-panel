import React from "react";
import useTitle from "../../../hooks/useTitle";
import Header from "./header";
import usePagination from "../../../hooks/usePagination";
import useProductFilter from "../../../hooks/filter/useProductFilter";
import Content from "./content";
import { useProductsV2 } from "../../../graphql/requests/product/all-products.query";

const ProductList = () => {
  useTitle("Продукція");

  const { pagination } = usePagination();
  const filter = useProductFilter();

  const result = useProductsV2(pagination, filter);

  return (
    <>
      <Header />
      <Content {...result} />
    </>
  );
};

export default ProductList;
