import { gql, useQuery } from "@apollo/client";
import { IUser, User } from "../../../entities/User";
import { clearAccessToken, setUser } from "../../../redux/reducers/auth.reducer";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { State } from "../../../redux/reducers";

export interface CurrentUser {
  user: IUser;
}

export const CURRENT_USER = gql`
  query {
    user: currentUser {
      id
      firstName
      lastName
      email
      createdAt
      updatedAt
    }
  }
`;

export const useCurrentUser = () => {
  const dispatch = useDispatch();

  const { accessToken, user } = useSelector(({ auth }: State) => auth);

  const { data, error, refetch } = useQuery<CurrentUser>(CURRENT_USER, {
    fetchPolicy: "cache-and-network",
  });

  useEffect(() => {
    accessToken && refetch();
  }, [accessToken, refetch]);

  useEffect(() => {
    error && dispatch(clearAccessToken());
  }, [error, dispatch]);

  useEffect(() => {
    data && dispatch(setUser(data.user));
  }, [data, dispatch]);

  return User.ofNullable(user);
};
