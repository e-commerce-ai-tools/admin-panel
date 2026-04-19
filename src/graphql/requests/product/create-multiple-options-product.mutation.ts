import { gql, useMutation } from "@apollo/client";
import { IBaseEntity } from "../../../utils/entities/base.entity";
import {
  somethingWentWrongMessage,
  successfullySavedMessage,
} from "../../../components/common/messages/extra";
import useRedirect from "../../../hooks/useRedirect";
import { routes } from "../../../router/routes";
import { combine } from "../../../utils/combine";
import { IMultipleOptionsProduct } from "../../../entities/product/MultipleOptionsProduct";
import { generatePath } from "react-router-dom";
import { IOption } from "../../../entities/product/Option";

export interface CreateProductData {
  product: { id: string };
}

export interface CreateProductVars {
  product: Omit<IMultipleOptionsProduct, keyof IBaseEntity | "type" | "options"> & {
    options: (Omit<IOption, "id"> & { id?: string })[];
  };
}

export const CREATE_MULTIPLE_OPTIONS_PRODUCT = gql`
  mutation ($product: CreateMultipleOptionsProductInput!) {
    product: createMultipleOptionsProduct(product: $product) {
      id
    }
  }
`;

export const useCreateMultipleOptionsProduct = () => {
  const redirect = useRedirect();

  const editProductRedirect = ({ product: { id } }: CreateProductData) => {
    redirect(generatePath(routes.product.edit, { id }));
  };

  return useMutation<CreateProductData, CreateProductVars>(
    CREATE_MULTIPLE_OPTIONS_PRODUCT,
    {
      onError: somethingWentWrongMessage,
      onCompleted: combine(successfullySavedMessage, editProductRedirect),
    },
  );
};
