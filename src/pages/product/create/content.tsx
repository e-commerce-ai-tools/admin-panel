import React from "react";
import { FormInstance } from "antd";
import { IProduct } from "../../../entities/product/Product";
import AppContent from "../../../layout/AppContent";
import ProductForm from "../../../components/product/form";

interface Props {
  save: (product: IProduct) => void;
  form: FormInstance;
}

const Content: React.FC<Props> = ({ form, save }) => (
  <AppContent>
    <ProductForm form={form} onSave={save} />
  </AppContent>
);

export default Content;
