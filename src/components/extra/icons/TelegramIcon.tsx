import React from "react";

const TelegramIcon: React.FC<
  React.DetailedHTMLProps<React.ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement>
> = (props) => {
  return <img src={`${process.env.PUBLIC_URL}/telegram.png`} alt="Telegram" {...props} />;
};

export default TelegramIcon;
