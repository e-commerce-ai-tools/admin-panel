import React from "react";

const InstagramIcon: React.FC<
  React.DetailedHTMLProps<React.ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement>
> = (props) => {
  return (
    <img src={`${process.env.PUBLIC_URL}/instagram.png`} alt="Instagram" {...props} />
  );
};

export default InstagramIcon;
