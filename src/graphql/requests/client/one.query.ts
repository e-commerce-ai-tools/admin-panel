import { gql, useQuery } from "@apollo/client";
import { IClient } from "../../../entities/Client";

export interface ClientData {
  client: IClient;
}

export interface ClientVars {
  id: string;
}

export const ALL_CLIENTS = gql`
  query ($id: String!) {
    client: client(id: $id) {
      id
      telegramId
      lastName
      firstName
      username
      createdAt
      updatedAt
    }
  }
`;

export const useClient = (id: string) =>
  useQuery<ClientData, ClientVars>(ALL_CLIENTS, {
    fetchPolicy: "network-only",
    variables: { id },
  });
