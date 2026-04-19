import { StringParam, useQueryParam } from "use-query-params";

const useCategory = () => {
  return useQueryParam("category", StringParam);
};

export default useCategory;
