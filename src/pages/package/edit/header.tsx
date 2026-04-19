import React from "react";
import { PageHeader } from "@ant-design/pro-components";
import AppHeader from "../../../layout/AppHeader";
import SaveButton from "../../../components/common/buttons/SaveButton";
import DeleteButton from "../../../components/common/buttons/DeleteButton";

interface Props {
  saving: boolean;
  deleting: boolean;
  onSubmit: () => void;
  onDelete: () => void;
  loading?: boolean;
  hasError: boolean;
  canBeDeleted: boolean;
}

const Header: React.FC<Props> = ({
  onSubmit,
  loading,
  hasError,
  saving,
  deleting,
  onDelete,
  canBeDeleted,
}) => (
  <AppHeader>
    <PageHeader
      title="Редагування пакування"
      extra={[
        <SaveButton
          key="save"
          onClick={onSubmit}
          loading={saving}
          disabled={loading || hasError}
        />,
        <DeleteButton
          key="delete"
          deleting={deleting}
          onClink={onDelete}
          disabled={loading || hasError || !canBeDeleted}
        />,
      ]}
    />
  </AppHeader>
);

export default Header;
