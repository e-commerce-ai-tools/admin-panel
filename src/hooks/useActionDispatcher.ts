import { useDispatch } from "react-redux";
import { useCallback } from "react";

const useActionDispatcher = (action: (payload?: any) => any) => {
  const dispatch = useDispatch();
  return useCallback((payload?: any) => dispatch(action(payload)), [action, dispatch]);
};

export default useActionDispatcher;
