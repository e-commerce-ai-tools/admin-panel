import { gql, useMutation } from "@apollo/client";
import { IBaseEntity } from "../../../utils/entities/base.entity";
import {
  somethingWentWrongMessage,
  successfullySavedMessage,
} from "../../../components/common/messages/extra";
import { IMultipleOptionsProduct } from "../../../entities/product/MultipleOptionsProduct";
import { IOption } from "../../../entities/product/Option";

export interface UpdateProductData {
  product: { id: string };
}

export interface UpdateProductVars {
  id: string;
  product: Omit<IMultipleOptionsProduct, keyof IBaseEntity | "type" | "options"> & {
    options: (Omit<IOption, "id"> & { id?: string })[];
  };
}

export const UPDATE_MULTIPLE_OPTIONS_PRODUCT = gql`
  mutation ($id: String!, $product: UpdateMultipleOptionsProductInput!) {
    product: updateMultipleOptionsProduct(id: $id, product: $product) {
      id
    }
  }
`;

export const useUpdateMultipleOptionsProduct = () =>
  useMutation<UpdateProductData, UpdateProductVars>(UPDATE_MULTIPLE_OPTIONS_PRODUCT, {
    onError: somethingWentWrongMessage,
    onCompleted: successfullySavedMessage,
  });
