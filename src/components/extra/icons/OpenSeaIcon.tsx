import React from "react";

const OpenSeaIcon: React.FC<
  React.DetailedHTMLProps<React.ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement>
> = (props) => {
  return <img src={`${process.env.PUBLIC_URL}/opensea.png`} alt="OpenSea" {...props} />;
};

export default OpenSeaIcon;
