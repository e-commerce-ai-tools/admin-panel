import { gql, useQuery } from "@apollo/client";
import { IBasket } from "../../../entities/Basket";

export interface BasketData {
  basket: IBasket;
}

export interface BasketVars {
  client: string;
}

export const BASKET = gql`
  query ($client: String!) {
    basket: basket(client: $client) {
      id
      client
      items {
        option
        count
        product {
          id
          name
        }
      }
      createdAt
      updatedAt
    }
  }
`;

export const useBasket = (client: string) =>
  useQuery<BasketData, BasketVars>(BASKET, {
    fetchPolicy: "network-only",
    variables: { client },
  });
