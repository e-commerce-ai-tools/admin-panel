import React from "react";
import { ClockCircleOutlined } from "@ant-design/icons";
import { TimelineItemProps } from "antd";

const dateCard = (date: string): TimelineItemProps => ({
  dot: <ClockCircleOutlined style={{ fontSize: "20px" }} />,
  children: date,
});

export default dateCard;
