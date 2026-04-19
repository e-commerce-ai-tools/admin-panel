import React from "react";
import AppContent from "../../../layout/AppContent";
import { FormInstance, Spin } from "antd";
import { ApolloError } from "@apollo/client";
import { Category, ICategory } from "../../../entities/Category";
import ServerErrorMessage from "../../../components/common/messages/ServerErrorMessage";
import { is404 } from "../../../utils/http";
import NotFoundMessage from "../../../components/common/messages/NotFoundMessage";
import CategoryForm from "../../../components/category/form";

interface Props {
  form: FormInstance;
  loading: boolean;
  error?: ApolloError;
  category?: Category;
  onSave: (category: ICategory) => void;
}

const Content: React.FC<Props> = ({ form, loading, error, category, onSave }) => {
  if (loading) {
    return <Spin size="large" style={{ marginTop: 25 }} />;
  }

  return (
    <AppContent>
      {error && !is404(error as ApolloError) && <ServerErrorMessage />}
      {error && is404(error as ApolloError) && <NotFoundMessage />}
      {!error && <CategoryForm form={form} category={category} onSave={onSave} />}
    </AppContent>
  );
};

export default Content;
