import { gql, useQuery } from "@apollo/client";
import { ICategory } from "../../../entities/Category";
import { IPagination } from "../../../utils/entities/pagination.entity";
import { IMeta } from "../../../utils/entities/meta.entity";

export interface AllCategoriesData {
  categories: ICategory[];
  meta: IMeta;
}

export interface AllCategoriesVars {
  pagination?: IPagination;
  filter?: { isHidden?: boolean };
}

export const ALL_CATEGORIES = gql`
  query ($pagination: Pagination, $filter: CategoryFilter) {
    categories: allCategories(pagination: $pagination, filter: $filter) {
      id
      name
      isHidden
      createdAt
      updatedAt
    }
    meta: allCategoriesMeta(filter: $filter) {
      total
    }
  }
`;

export const useCategories = (
  pagination?: IPagination,
  filter?: { isHidden?: boolean },
) =>
  useQuery<AllCategoriesData, AllCategoriesVars>(ALL_CATEGORIES, {
    fetchPolicy: "network-only",
    variables: { pagination, filter },
  });
