import React from "react";
import { FormInstance } from "antd";
import PackageForm from "../../../components/package/form";
import { IPackage } from "../../../entities/Package";
import AppContent from "../../../layout/AppContent";

interface Props {
  save: (packageData: IPackage) => void;
  form: FormInstance;
}

const Content: React.FC<Props> = ({ form, save }) => (
  <AppContent>
    <PackageForm form={form} onSave={save} />
  </AppContent>
);

export default Content;
