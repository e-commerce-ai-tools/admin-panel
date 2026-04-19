import { gql, useMutation } from "@apollo/client";
import {
  somethingWentWrongMessage,
  successfullyDeletedMessage,
} from "../../../components/common/messages/extra";
import { DeleteVars } from "../../../utils/delete.mutation";
import useRedirect from "../../../hooks/useRedirect";
import { routes } from "../../../router/routes";
import { combine } from "../../../utils/combine";

export const DELETE_PACKAGE = gql`
  mutation ($id: String!) {
    package: deletePackage(id: $id) {
      id
    }
  }
`;

export const useDeletePackage = (id: string) => {
  const redirect = useRedirect();
  const packageListRedirect = () => redirect(routes.package.list);

  return useMutation<any, DeleteVars>(DELETE_PACKAGE, {
    variables: { id },
    onError: somethingWentWrongMessage,
    onCompleted: combine(successfullyDeletedMessage, packageListRedirect),
  });
};
