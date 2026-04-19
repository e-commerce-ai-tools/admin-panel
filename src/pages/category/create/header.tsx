import React from "react";
import AppHeader from "../../../layout/AppHeader";
import SaveButton from "../../../components/common/buttons/SaveButton";
import { PageHeader } from "@ant-design/pro-components";

interface Props {
  saving?: boolean;
  onSubmit: () => void;
}

const Header: React.FC<Props> = ({ onSubmit, saving }) => (
  <AppHeader>
    <PageHeader
      title="Створення категорії"
      extra={[<SaveButton key="save" onClick={onSubmit} loading={saving} />]}
    />
  </AppHeader>
);

export default Header;
