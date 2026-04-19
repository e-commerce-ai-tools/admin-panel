import { AxiosRequestConfig, AxiosResponse } from "axios";
import { useCallback, useState } from "react";
import { apiClient } from "../axios";

const MOCK_FUNCTION = () => {};

export interface RequestHandlers {
  onComplete?: (data: any) => void;
  onError?: (response: any) => void;
}

const useRequest = (config: AxiosRequestConfig, handlers: RequestHandlers = {}) => {
  const { onComplete = MOCK_FUNCTION, onError = MOCK_FUNCTION } = handlers;

  const [response, setResponse] = useState<AxiosResponse | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any | undefined>(undefined);

  const fetch = useCallback(
    (data?: any) => {
      setResponse(undefined);
      setLoading(true);
      setError(undefined);

      apiClient
        .request({ ...config, data })
        .then((response) => {
          setResponse(response);

          const hasError = response.status >= 400 && response.status < 500;
          setError(hasError ? response.data : undefined);

          hasError ? onError(response) : onComplete(response.data);
        })
        .catch((reason) => {
          setError(reason);
          onError({ error: "Server error" });
        })
        .finally(() => {
          setLoading(false);
        });
    },
    [config, onComplete, onError],
  );

  return { data: response && response.data, response, loading, error, fetch };
};

export default useRequest;
