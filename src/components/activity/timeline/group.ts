import dateCard from "./cards/date";
import { Activity } from "../../../entities/Activity";
import activityCard from "./cards/activity";

const activityGroup = (date: string, activities: Activity[]) => {
  return [dateCard(date), ...activities.map((activity) => activityCard(activity))];
};

export default activityGroup;
