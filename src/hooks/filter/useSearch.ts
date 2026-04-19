import { StringParam, useQueryParam } from "use-query-params";

const useSearch = () => {
  return useQueryParam("search", StringParam);
};

export default useSearch;
