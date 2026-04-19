import { gql, useQuery } from "@apollo/client";
import { IMeta } from "../../../utils/entities/meta.entity";
import { IPagination } from "../../../utils/entities/pagination.entity";
import { ProductFragment } from "../../fragments/product/product.fragment";
import { IProduct, ProductFactory } from "../../../entities/product/Product";

export interface AllProductsData {
  products: IProduct[];
  meta: IMeta;
}

export interface AllProductsVars {
  pagination?: IPagination;
  filter?: {
    search?: string;
    category?: string;
    isHidden?: boolean;
  };
}

export const ALL_PRODUCTS = gql`
  ${ProductFragment}

  query ($pagination: Pagination, $filter: ProductFilter) {
    products: allProductsV2(pagination: $pagination, filter: $filter) {
      ... on SingleOptionProduct {
        ...SingleOptionProduct
      }
      ... on MultipleOptionsProduct {
        ...MultipleOptionsProduct
      }
    }
    meta: allProductsV2Meta(filter: $filter) {
      total
    }
  }
`;

export const useProductsV2 = (
  pagination: IPagination,
  filter: AllProductsVars["filter"],
) => {
  const { data, ...queryResult } = useQuery<AllProductsData, AllProductsVars>(
    ALL_PRODUCTS,
    {
      fetchPolicy: "network-only",
      variables: { pagination, filter },
    },
  );

  const total = data?.meta.total || 0;
  const products = (data?.products || []).map(ProductFactory.of);

  return { ...queryResult, products, total };
};
