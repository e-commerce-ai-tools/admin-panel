import React from "react";
import { Space } from "antd";
import AppHeader from "../../../layout/AppHeader";
import SaveButton from "../../../components/common/buttons/SaveButton";
import DeleteButton from "../../../components/common/buttons/DeleteButton";
import { UnorderedListOutlined } from "@ant-design/icons";
import { generatePath } from "react-router-dom";
import { routes } from "../../../router/routes";
import LinkButton from "../../../components/common/buttons/LinkButton";
import useIdParam from "../../../hooks/useIdParam";
import { PageHeader } from "@ant-design/pro-components";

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
}) => {
  const id = useIdParam();
  return (
    <AppHeader>
      <PageHeader
        title="Редагування категорії"
        extra={[
          <Space wrap>
            <SaveButton
              key="save"
              onClick={onSubmit}
              loading={saving}
              disabled={loading || hasError}
            />
            <DeleteButton
              key="delete"
              deleting={deleting}
              onClink={onDelete}
              disabled={loading || hasError || !canBeDeleted}
            />
            <LinkButton
              icon={<UnorderedListOutlined />}
              route={generatePath(routes.category.products, { id })}
            >
              Продукція
            </LinkButton>
          </Space>,
        ]}
      />
    </AppHeader>
  );
};

export default Header;
