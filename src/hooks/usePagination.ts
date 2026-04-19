import { useQueryParams, NumberParam, withDefault } from "use-query-params";
import { useCallback } from "react";

const usePagination = () => {
  const [pagination, setPagination] = useQueryParams({
    perPage: withDefault(NumberParam, 15),
    page: withDefault(NumberParam, 1),
  });

  const clear = useCallback(
    () => setPagination({ ...pagination, page: undefined }),
    [pagination, setPagination],
  );

  return { pagination, setPagination, clear };
};

export default usePagination;
