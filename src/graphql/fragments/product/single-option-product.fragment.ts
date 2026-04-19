import { gql } from "@apollo/client";
import { CategoryFragment } from "../category.fragment";

export const SingleOptionProductFragment = gql`
  ${CategoryFragment}

  fragment SingleOptionProduct on SingleOptionProduct {
    id
    createdAt
    updatedAt
    name
    description
    isHidden
    alias
    price
    type
    category {
      ...Category
    }
    warehouse
    __typename
  }
`;
