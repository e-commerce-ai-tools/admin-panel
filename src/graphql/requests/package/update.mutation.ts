import { gql, useMutation } from "@apollo/client";
import { IBaseEntity } from "../../../utils/entities/base.entity";
import {
  somethingWentWrongMessage,
  successfullySavedMessage,
} from "../../../components/common/messages/extra";
import { IPackage } from "../../../entities/Package";

export interface UpdatePackageData {
  package: IPackage;
}

export interface UpdatePackageVars {
  id: string;
  package: Omit<IPackage, keyof IBaseEntity>;
}

export const UPDATE_PACKAGE = gql`
  mutation ($id: String!, $package: PackageInput!) {
    package: updatePackage(id: $id, package: $package) {
      id
    }
  }
`;

export const useUpdatePackage = () =>
  useMutation<UpdatePackageData, UpdatePackageVars>(UPDATE_PACKAGE, {
    onError: somethingWentWrongMessage,
    onCompleted: successfullySavedMessage,
  });
