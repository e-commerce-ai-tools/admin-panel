import React, { ReactNode } from "react";
import { Button } from "antd";
import { Link } from "react-router-dom";

interface Props {
  route: string;
  icon?: ReactNode;
  children?: ReactNode;
}

const LinkButton: React.FC<Props> = ({ route, icon, children }) => (
  <Link to={route}>
    <Button type="link" icon={icon}>
      {children}
    </Button>
  </Link>
);

export default LinkButton;
