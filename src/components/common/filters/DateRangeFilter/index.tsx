import React from "react";
import { DatePicker } from "antd";
import useDateRangeFilter from "../../../../hooks/filter/useDateRangeFilter";
import dayjs from "dayjs";

const parseDate = (dates: any[] | null, index: number) => {
  return dates ? (dates as any)[index].toDate() : undefined;
};

const prepareDate = (date?: Date | null) => {
  return date ? dayjs(date) : null;
};

const DateRangeFilter: React.FC = () => {
  const { startDate, endDate, setRange } = useDateRangeFilter();

  return (
    <DatePicker.RangePicker
      defaultValue={[prepareDate(startDate), prepareDate(endDate)]}
      onChange={(dates) => {
        setRange({
          startDate: parseDate(dates, 0),
          endDate: parseDate(dates, 1),
        });
      }}
    />
  );
};

export default DateRangeFilter;
