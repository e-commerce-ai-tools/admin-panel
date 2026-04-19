import React from "react";
import { Result } from "antd";

const NotFoundMessage: React.FC = () => (
  <Result status="404" title="404" subTitle="Упс.. Сторінка не існує" />
);

export default NotFoundMessage;
