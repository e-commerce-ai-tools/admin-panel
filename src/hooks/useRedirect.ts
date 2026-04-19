import { useHistory } from "react-router-dom";
import { useCallback } from "react";

const useRedirect = () => {
  const history = useHistory();
  return useCallback((route: string) => history.push(route), [history]);
};

export default useRedirect;
