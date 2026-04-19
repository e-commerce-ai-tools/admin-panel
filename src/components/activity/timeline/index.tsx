import React from "react";
import { Activity } from "../../../entities/Activity";
import { Empty, Timeline, TimelineItemProps } from "antd";
import dayjs from "dayjs";
import activityGroup from "./group";

interface Props {
  activities: Activity[];
}

const DATE_FORMAT = "YYYY-MM-DD";

const groupByDate = (activities: Activity[]) => {
  return activities.reduce((groups: Record<string, Activity[]>, activity) => {
    const date = dayjs(activity.createdAt).format(DATE_FORMAT);

    if (groups[date]) {
      groups[date].push(activity);
    } else {
      groups[date] = [activity];
    }

    return groups;
  }, {});
};

const getSortedDates = (dates: string[]) => {
  return dates
    .map((date) => dayjs(date, DATE_FORMAT))
    .sort((a, b) => b.unix() - a.unix())
    .map((date) => date.format(DATE_FORMAT));
};

const ActivityTimeline: React.FC<Props> = ({ activities }) => {
  if (activities.length === 0) {
    return <Empty description="Відсутня активність" />;
  }

  const activityGroups = groupByDate(activities);
  const sortDates = getSortedDates(Object.keys(activityGroups));

  const items: TimelineItemProps[] = sortDates
    .map((date) => activityGroup(date, activityGroups[date]))
    .reduce((a, b) => [...a, ...b], []);

  return <Timeline items={items} />;
};

export default ActivityTimeline;
