import React from "react";
import { LoadingOutlined, SaveOutlined } from "@ant-design/icons";
import { Button } from "antd";

interface Props {
  loading?: boolean;
  onClick: () => void;
  disabled?: boolean;
}

const SaveButton: React.FC<Props> = ({ onClick, disabled, loading }) => (
  <Button
    onClick={onClick}
    icon={loading ? <LoadingOutlined spin /> : <SaveOutlined />}
    disabled={disabled}
  >
    Зберегти
  </Button>
);

export default SaveButton;
