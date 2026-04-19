import { gql } from "@apollo/client";
import { OptionFragment } from "./option.fragment";
import { CategoryFragment } from "../category.fragment";

export const MultipleOptionsProductFragment = gql`
  ${OptionFragment}
  ${CategoryFragment}

  fragment MultipleOptionsProduct on MultipleOptionsProduct {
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
    generalOptionsName
    options {
      ...Option
    }
    __typename
  }
`;
