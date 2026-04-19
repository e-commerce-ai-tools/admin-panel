import { gql, useQuery } from "@apollo/client";
import { IProduct, ProductFactory } from "../../../entities/product/Product";
import { ProductFragment } from "../../fragments/product/product.fragment";
import { useMemo } from "react";

export interface ProductData {
  product: IProduct;
}

export interface ProductVars {
  id: string;
}

export const PRODUCT = gql`
  ${ProductFragment}

  query ($id: String!) {
    product: productV2(id: $id) {
      ... on SingleOptionProduct {
        ...SingleOptionProduct
      }
      ... on MultipleOptionsProduct {
        ...MultipleOptionsProduct
      }
    }
  }
`;

export const useProduct = (id: string) => {
  const { data, ...queryResult } = useQuery<ProductData, ProductVars>(PRODUCT, {
    fetchPolicy: "network-only",
    variables: { id },
  });

  const product = useMemo(() => data && ProductFactory.of(data.product), [data]);
  return { ...queryResult, product };
};
