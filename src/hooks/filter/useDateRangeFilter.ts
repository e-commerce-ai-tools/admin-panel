import { useQueryParam, DateParam } from "use-query-params";
import { useCallback } from "react";

const useDateRangeFilter = () => {
  const [startDate, setStartDate] = useQueryParam("startDate", DateParam);
  const [endDate, setEndDate] = useQueryParam("endDate", DateParam);

  const setRange = useCallback(
    ({ startDate, endDate }: { startDate: Date; endDate: Date }) => {
      setStartDate(startDate);
      setEndDate(endDate);
    },
    [setEndDate, setStartDate],
  );

  return {
    startDate: startDate as Date,
    endDate: endDate as Date,
    setRange,
  };
};

export default useDateRangeFilter;
