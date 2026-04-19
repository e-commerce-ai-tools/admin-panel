import React from "react";

const FacebookIcon: React.FC<
  React.DetailedHTMLProps<React.ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement>
> = (props) => {
  return <img src={`${process.env.PUBLIC_URL}/facebook.png`} alt="Facebook" {...props} />;
};

export default FacebookIcon;
