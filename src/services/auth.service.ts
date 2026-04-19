import useRequest, { RequestHandlers } from "../hooks/useRequest";

const useLogin = (handlers: RequestHandlers = {}) =>
  useRequest(
    {
      url: "/auth/login",
      method: "post",
    },
    handlers,
  );

export default class AuthService {
  static useLogin = useLogin;
}
