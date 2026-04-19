import React from "react";
import { Button, Modal } from "antd";
import {
  DeleteOutlined,
  ExclamationCircleOutlined,
  LoadingOutlined,
} from "@ant-design/icons";

interface Props {
  deleting: boolean;
  onClink: () => void;
  disabled?: boolean;
}

const DeleteButton: React.FC<Props> = ({ deleting, onClink, disabled }) => {
  const handleDelete = () => {
    Modal.confirm({
      width: 400,
      title: "Чи Ви справді хочете видалити?",
      icon: <ExclamationCircleOutlined />,
      content: "Дані буде втрачено",
      okText: "Так",
      okType: "danger",
      cancelText: "Ні",
      onOk: onClink,
    });
  };

  return (
    <Button
      icon={deleting ? <LoadingOutlined spin /> : <DeleteOutlined />}
      onClick={handleDelete}
      disabled={disabled}
      danger
    >
      Видалити
    </Button>
  );
};

export default DeleteButton;
