import { gql, useQuery } from "@apollo/client";
import { IClient } from "../../../entities/Client";
import { IMeta } from "../../../utils/entities/meta.entity";
import { IPagination } from "../../../utils/entities/pagination.entity";

export interface AllClientsData {
  clients: IClient[];
  meta: IMeta;
}

export interface AllClientsVars {
  pagination?: {
    perPage: number;
    page: number;
  };
  filter?: {
    search?: string;
  };
}

export const ALL_CLIENTS = gql`
  query ($pagination: Pagination, $filter: ClientFilter) {
    clients: allClients(pagination: $pagination, filter: $filter) {
      id
      telegramId
      lastName
      firstName
      username
      createdAt
      updatedAt
    }
    meta: allClientsMeta(filter: $filter) {
      total
    }
  }
`;

export const useClients = (pagination?: IPagination, filter?: { search?: string }) =>
  useQuery<AllClientsData, AllClientsVars>(ALL_CLIENTS, {
    fetchPolicy: "network-only",
    variables: { pagination, filter },
  });
