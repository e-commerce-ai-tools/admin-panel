import { gql, useMutation } from "@apollo/client";
import {
  somethingWentWrongMessage,
  successfullyDeletedMessage,
} from "../../../components/common/messages/extra";
import { DeleteVars } from "../../../utils/delete.mutation";
import useRedirect from "../../../hooks/useRedirect";
import { routes } from "../../../router/routes";
import { combine } from "../../../utils/combine";

export const DELETE_PRODUCT = gql`
  mutation ($id: String!) {
    product: deleteProduct(id: $id) {
      ... on BaseModel {
        id
      }
    }
  }
`;

export const useDeleteProduct = (id: string) => {
  const redirect = useRedirect();
  const productListRedirect = () => redirect(routes.product.list);

  return useMutation<any, DeleteVars>(DELETE_PRODUCT, {
    variables: { id },
    onError: somethingWentWrongMessage,
    onCompleted: combine(successfullyDeletedMessage, productListRedirect),
  });
};
