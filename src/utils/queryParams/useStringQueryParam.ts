import { StringParam, useQueryParam } from "use-query-params";

const useStringQueryParam = (name: string) => {
  return useQueryParam(name, StringParam);
};

export default useStringQueryParam;
