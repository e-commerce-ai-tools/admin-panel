import { gql } from "@apollo/client";

export const CategoryFragment = gql`
  fragment Category on Category {
    id
    name
    isHidden
    isAssigned
    createdAt
    updatedAt
    __typename
  }
`;
