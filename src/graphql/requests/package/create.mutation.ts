import { gql, useMutation } from "@apollo/client";
import { IBaseEntity } from "../../../utils/entities/base.entity";
import {
  somethingWentWrongMessage,
  successfullySavedMessage,
} from "../../../components/common/messages/extra";
import useRedirect from "../../../hooks/useRedirect";
import { routes } from "../../../router/routes";
import { combine } from "../../../utils/combine";
import { IPackage } from "../../../entities/Package";

export interface CreatePackageData {
  package: IPackage;
}

export interface CreatePackageVars {
  package: Omit<IPackage, keyof IBaseEntity>;
}

export const CREATE_PACKAGE = gql`
  mutation ($package: PackageInput!) {
    package: createPackage(package: $package) {
      id
    }
  }
`;

export const useCreatePackage = () => {
  const redirect = useRedirect();

  const editPackageRedirect = ({ package: packageData }: CreatePackageData) => {
    redirect(routes.package.edit.replace(":id", packageData.id));
  };

  return useMutation<CreatePackageData, CreatePackageVars>(CREATE_PACKAGE, {
    onError: somethingWentWrongMessage,
    onCompleted: combine(successfullySavedMessage, editPackageRedirect),
  });
};
