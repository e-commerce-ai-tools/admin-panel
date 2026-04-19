import React from "react";
import { Button } from "antd";
import { SyncOutlined } from "@ant-design/icons";

interface Props {
  refresh: () => void;
}

const RefreshButton: React.FC<Props> = ({ refresh }) => (
  <Button icon={<SyncOutlined />} onClick={() => refresh()}>
    Оновити
  </Button>
);

export default RefreshButton;
