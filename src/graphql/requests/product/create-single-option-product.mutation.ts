import { gql, useMutation } from "@apollo/client";
import { IBaseEntity } from "../../../utils/entities/base.entity";
import {
  somethingWentWrongMessage,
  successfullySavedMessage,
} from "../../../components/common/messages/extra";
import useRedirect from "../../../hooks/useRedirect";
import { routes } from "../../../router/routes";
import { combine } from "../../../utils/combine";
import { ISingleOptionProduct } from "../../../entities/product/SingleOptionProduct";
import { generatePath } from "react-router-dom";

export interface CreateProductData {
  product: { id: string };
}

export interface CreateProductVars {
  product: Omit<ISingleOptionProduct, keyof IBaseEntity | "type"> & {
    warehouse?: number;
  };
}

export const CREATE_SINGLE_OPTION_PRODUCT = gql`
  mutation ($product: CreateSingleOptionProductInput!) {
    product: createSingleOptionProduct(product: $product) {
      id
    }
  }
`;

export const useCreateSingleOptionProduct = () => {
  const redirect = useRedirect();

  const editProductRedirect = ({ product: { id } }: CreateProductData) => {
    redirect(generatePath(routes.product.edit, { id }));
  };

  return useMutation<CreateProductData, CreateProductVars>(CREATE_SINGLE_OPTION_PRODUCT, {
    onError: somethingWentWrongMessage,
    onCompleted: combine(successfullySavedMessage, editProductRedirect),
  });
};
