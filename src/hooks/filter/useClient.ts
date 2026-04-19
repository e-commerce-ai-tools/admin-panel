import { StringParam, useQueryParam } from "use-query-params";

const useClient = () => {
  return useQueryParam("client", StringParam);
};

export default useClient;
