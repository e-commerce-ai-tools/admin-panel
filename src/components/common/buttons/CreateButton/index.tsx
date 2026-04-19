import React from "react";
import { Button } from "antd";
import { EditOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";

interface Props {
  route: string;
}

const CreateButton: React.FC<Props> = ({ route }) => (
  <Link to={route}>
    <Button icon={<EditOutlined />}>Створити</Button>
  </Link>
);

export default CreateButton;
