import { gql, useMutation } from "@apollo/client";
import { ICategory } from "../../../entities/Category";
import { IBaseEntity } from "../../../utils/entities/base.entity";
import {
  somethingWentWrongMessage,
  successfullySavedMessage,
} from "../../../components/common/messages/extra";
import useRedirect from "../../../hooks/useRedirect";
import { routes } from "../../../router/routes";
import { combine } from "../../../utils/combine";

export interface CreateCategoryData {
  category: ICategory;
}

export interface CreateCategoryVars {
  category: Omit<ICategory, keyof IBaseEntity>;
}

export const CREATE_CATEGORY = gql`
  mutation ($category: CategoryInput!) {
    category: createCategory(category: $category) {
      id
    }
  }
`;

export const useCreateCategory = () => {
  const redirect = useRedirect();

  const editCategoryRedirect = ({ category }: CreateCategoryData) => {
    redirect(routes.category.edit.replace(":id", category.id));
  };

  return useMutation<CreateCategoryData, CreateCategoryVars>(CREATE_CATEGORY, {
    onError: somethingWentWrongMessage,
    onCompleted: combine(successfullySavedMessage, editCategoryRedirect),
  });
};
