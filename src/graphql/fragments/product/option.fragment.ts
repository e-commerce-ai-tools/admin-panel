import { gql } from "@apollo/client";

export const OptionFragment = gql`
  fragment Option on Option {
    id
    name
    warehouse
  }
`;
