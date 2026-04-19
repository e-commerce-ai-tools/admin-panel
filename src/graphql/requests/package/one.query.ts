import { gql, useQuery } from "@apollo/client";
import { IPackage } from "../../../entities/Package";

export interface PackageData {
  package: IPackage;
}

export interface PackageVars {
  id: string;
}

export const PACKAGE = gql`
  query ($id: String!) {
    package: package(id: $id) {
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
  }
`;

export const usePackage = (id: string) =>
  useQuery<PackageData, PackageVars>(PACKAGE, {
    fetchPolicy: "network-only",
    variables: { id },
  });
