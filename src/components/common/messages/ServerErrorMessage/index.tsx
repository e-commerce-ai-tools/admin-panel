import React from "react";
import { Result } from "antd";

const ServerErrorMessage: React.FC = () => (
  <Result status="500" subTitle="Упс.. Щось пішло не так" />
);

export default ServerErrorMessage;
