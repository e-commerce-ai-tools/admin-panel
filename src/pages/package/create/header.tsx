import React from "react";
import { PageHeader } from "@ant-design/pro-components";
import AppHeader from "../../../layout/AppHeader";
import SaveButton from "../../../components/common/buttons/SaveButton";

interface Props {
  saving?: boolean;
  onSubmit: () => void;
}

const Header: React.FC<Props> = ({ onSubmit, saving }) => (
  <AppHeader>
    <PageHeader
      title="Створення пакування"
      extra={[<SaveButton key="save" onClick={onSubmit} loading={saving} />]}
    />
  </AppHeader>
);

export default Header;
