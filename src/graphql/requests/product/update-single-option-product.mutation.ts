import { gql, useMutation } from "@apollo/client";
import { IBaseEntity } from "../../../utils/entities/base.entity";
import {
  somethingWentWrongMessage,
  successfullySavedMessage,
} from "../../../components/common/messages/extra";
import { ISingleOptionProduct } from "../../../entities/product/SingleOptionProduct";

export interface UpdateProductData {
  product: { id: string };
}

export interface UpdateProductVars {
  id: string;
  product: Omit<ISingleOptionProduct, keyof IBaseEntity | "type"> & {
    warehouse?: number;
  };
}

export const UPDATE_SINGLE_OPTION_PRODUCT = gql`
  mutation ($id: String!, $product: UpdateSingleOptionProductInput!) {
    product: updateSingleOptionProduct(id: $id, product: $product) {
      id
    }
  }
`;

export const useUpdateSingleOptionProduct = () =>
  useMutation<UpdateProductData, UpdateProductVars>(UPDATE_SINGLE_OPTION_PRODUCT, {
    onError: somethingWentWrongMessage,
    onCompleted: successfullySavedMessage,
  });
