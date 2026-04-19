import React from "react";
import Logo from "../components/common/Logo";
import { Row } from "antd";

const AppLogo: React.FC = () => (
  <Row style={{ margin: 6 }} justify="center">
    <Logo style={{ width: 56 }} />
  </Row>
);

export default AppLogo;
