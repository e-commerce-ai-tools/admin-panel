import Header from "./header";
import React from "react";
import { useTitle } from "ahooks";

const Notification: React.FC = () => {
  useTitle("Сповіщення");

  return <Header />;
};
export default Notification;
