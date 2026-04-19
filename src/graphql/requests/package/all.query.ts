import { gql, useQuery } from "@apollo/client";
import { IPagination } from "../../../utils/entities/pagination.entity";
import { IMeta } from "../../../utils/entities/meta.entity";
import { IPackage } from "../../../entities/Package";

export interface AllPackageData {
  packages: IPackage[];
  meta: IMeta;
}

export interface AllPackagesVars {
  pagination?: IPagination;
  filter?: {
    search?: string;
  };
}

export const ALL_PACKAGES = gql`
  query ($pagination: Pagination, $filter: PackageFilter) {
    packages: allPackages(pagination: $pagination, filter: $filter) {
      id
      name
      options {
        id
        cost
        count
      }
      createdAt
      updatedAt
    }
    meta: allPackagesMeta(filter: $filter) {
      total
    }
  }
`;

export const usePackages = (pagination?: IPagination, filter?: { search?: string }) =>
  useQuery<AllPackageData, AllPackagesVars>(ALL_PACKAGES, {
    fetchPolicy: "network-only",
    variables: { pagination, filter },
  });
