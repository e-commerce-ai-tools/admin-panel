import { StringParam, useQueryParam } from "use-query-params";

const usePackage = () => {
  return useQueryParam("package", StringParam);
};

export default usePackage;
