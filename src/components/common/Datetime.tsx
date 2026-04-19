import React from "react";
import Moment from "react-moment";

interface Props {
  children: Date;
}
const Datetime = ({ children: date }: Props) => (
  <Moment format="YYYY-MM-DD HH:mm">{date.toISOString()}</Moment>
);

export const formatDatetime = (date: Date) => <Datetime>{date}</Datetime>;

export default Datetime;
