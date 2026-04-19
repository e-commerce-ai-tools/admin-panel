import React from "react";
import { Space, Typography } from "antd";

interface Props {
  text: string;
  icon: React.ReactNode;
  link: string;
}

const Link: React.FC<Props> = ({ text, icon, link }) => {
  return (
    <a href={link}>
      <div
        style={{
          width: 300,
          maxWidth: "100%",
          margin: "15px 0",
          backgroundColor: "#000000",
          padding: "25px 15px",
          borderRadius: "30px",
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          height: 28,
        }}
      >
        <Space size="middle">
          {icon}
          <Typography style={{ color: "white" }}>{text}</Typography>
        </Space>
      </div>
    </a>
  );
};

export default Link;
