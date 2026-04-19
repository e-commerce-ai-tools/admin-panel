import useStringQueryParam from "../../utils/queryParams/useStringQueryParam";

const useHidden = () => {
  return useStringQueryParam("isHidden");
};

export default useHidden;
