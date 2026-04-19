import { gql, useMutation } from "@apollo/client";
import {
  somethingWentWrongMessage,
  successfullyDeletedMessage,
} from "../../../components/common/messages/extra";
import { DeleteVars } from "../../../utils/delete.mutation";
import useRedirect from "../../../hooks/useRedirect";
import { routes } from "../../../router/routes";
import { combine } from "../../../utils/combine";

export const DELETE_CATEGORY = gql`
  mutation ($id: String!) {
    category: deleteCategory(id: $id) {
      id
    }
  }
`;

export const useDeleteCategory = (id: string) => {
  const redirect = useRedirect();
  const categoryListRedirect = () => redirect(routes.category.list);

  return useMutation<any, DeleteVars>(DELETE_CATEGORY, {
    variables: { id },
    onError: somethingWentWrongMessage,
    onCompleted: combine(successfullyDeletedMessage, categoryListRedirect),
  });
};
