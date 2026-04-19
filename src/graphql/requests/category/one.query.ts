import { gql, useQuery } from "@apollo/client";
import { ICategory } from "../../../entities/Category";

export interface CategoryData {
  category: ICategory;
}

export interface CategoryVars {
  id: string;
}

export const CATEGORY = gql`
  query ($id: String!) {
    category: category(id: $id) {
      id
      name
      isHidden
      createdAt
      updatedAt
      isAssigned
    }
  }
`;

export const useCategory = (id: string) =>
  useQuery<CategoryData, CategoryVars>(CATEGORY, {
    fetchPolicy: "network-only",
    variables: { id },
  });
