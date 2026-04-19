import { gql } from "@apollo/client";
import { SingleOptionProductFragment } from "./single-option-product.fragment";
import { MultipleOptionsProductFragment } from "./multiple-options-product.fragment";

export const ProductFragment = gql`
  ${SingleOptionProductFragment}
  ${MultipleOptionsProductFragment}
`;
