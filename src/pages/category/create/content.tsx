import React from "react";
import AppContent from "../../../layout/AppContent";
import { FormInstance } from "antd";
import CategoryForm from "../../../components/category/form";
import { ICategory } from "../../../entities/Category";

interface Props {
  save: (category: ICategory) => void;
  form: FormInstance;
}

const Content: React.FC<Props> = ({ form, save }) => (
  <AppContent>
    <CategoryForm form={form} onSave={save} />
  </AppContent>
);

export default Content;
