import React from "react";
import { EditOutlined } from "@ant-design/icons";
import LinkButton from "../LinkButton";
import { generatePath } from "react-router-dom";

interface Props {
  route: string;
  id?: string;
}

const EditButton: React.FC<Props> = ({ route, id }) => (
  <LinkButton icon={<EditOutlined />} route={generatePath(route, { id })}>
    Редагувати
  </LinkButton>
);

export default EditButton;
