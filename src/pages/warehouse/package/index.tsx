import React from "react";
import useTitle from "../../../hooks/useTitle";
import Header from "./header";

const PackageWarehouse: React.FunctionComponent = () => {
  useTitle("Наявність пакування на складі");

  return (
    <>
      <Header />
    </>
  );
};

export default PackageWarehouse;
