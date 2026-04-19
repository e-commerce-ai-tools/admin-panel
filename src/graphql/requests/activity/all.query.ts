import { gql, useQuery } from "@apollo/client";
import { IActivity } from "../../../entities/Activity";

export interface AllActivitiesData {
  activities: IActivity[];
}

export interface AllActivitiesVars {
  filter?: {
    client?: string;
    startDate?: Date;
    endDate?: Date;
  };
}

export const ALL_ACTIVITIES = gql`
  query ($filter: ActivityFilter) {
    activities: allActivities(filter: $filter) {
      id
      payload
      type
      client
      createdAt
    }
  }
`;

export const useActivities = (filter?: AllActivitiesVars["filter"]) =>
  useQuery<AllActivitiesData, AllActivitiesVars>(ALL_ACTIVITIES, {
    fetchPolicy: "network-only",
    variables: { filter },
  });
