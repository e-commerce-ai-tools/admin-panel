import usePackage from "./usePackage";

const usePackageWarehouseFilter = () => {
  const [packageId] = usePackage();
  return {
    package: packageId as string | undefined,
  };
};

export default usePackageWarehouseFilter;
