import React from "react";
import useTitle from "../../../hooks/useTitle";
import Header from "./header";
import usePagination from "../../../hooks/usePagination";
import Content from "./content";
import { usePackages } from "../../../graphql/requests/package/all.query";
import { Package } from "../../../entities/Package";
import usePackageFilter from "../../../hooks/filter/usePackageFilter";

const PackageList: React.FunctionComponent = () => {
  useTitle("Пакування");
  const { pagination } = usePagination();
  const filter = usePackageFilter();

  const { data, loading, error } = usePackages(pagination, filter);

  return (
    <>
      <Header />
      <Content
        loading={loading}
        error={error}
        packages={data && data.packages.map(Package.of)}
        total={data && data.meta.total}
      />
    </>
  );
};

export default PackageList;
