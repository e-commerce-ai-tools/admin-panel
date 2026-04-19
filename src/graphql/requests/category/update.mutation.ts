import { gql, useMutation } from "@apollo/client";
import { ICategory } from "../../../entities/Category";
import { IBaseEntity } from "../../../utils/entities/base.entity";
import {
  somethingWentWrongMessage,
  successfullySavedMessage,
} from "../../../components/common/messages/extra";

export interface UpdateCategoryData {
  category: ICategory;
}

export interface UpdateCategoryVars {
  id: string;
  category: Omit<ICategory, keyof IBaseEntity>;
}

export const UPDATE_CATEGORY = gql`
  mutation ($id: String!, $category: CategoryInput!) {
    category: updateCategory(id: $id, category: $category) {
      id
    }
  }
`;

export const useUpdateCategory = () =>
  useMutation<UpdateCategoryData, UpdateCategoryVars>(UPDATE_CATEGORY, {
    onError: somethingWentWrongMessage,
    onCompleted: successfullySavedMessage,
  });
